<?php
/**
 * Plugin Name: CRUD Usuarios
 * Description: API REST para CRUD de usuarios
 * Version: 1.0.0
 */

if (!defined('ABSPATH')) exit;

// Configura permalinks uma unica vez para REST API funcionar
add_action('wp_loaded', function() {
    if (get_option('crud_permalink_ok') !== 'sim') {
        global $wp_rewrite;
        $wp_rewrite->set_permalink_structure('/%postname%/');
        $wp_rewrite->flush_rules(true);
        update_option('crud_permalink_ok', 'sim');
    }
}, 1);

// Registra o CPT
add_action('init', function() {
    register_post_type('usuario', array(
        'labels' => array(
            'name' => 'Usuarios',
            'singular_name' => 'Usuario',
            'add_new' => 'Adicionar Novo',
            'add_new_item' => 'Adicionar Novo Usuario',
        ),
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => true,
        'rest_base' => 'usuarios',
        'menu_icon' => 'dashicons-groups',
        'supports' => array('title'),
    ));
});

// Registra endpoints REST
add_action('rest_api_init', function() {

    register_rest_route('crud/v1', '/usuarios', array(
        'methods' => 'GET',
        'callback' => 'crud_listar',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('crud/v1', '/usuarios', array(
        'methods' => 'POST',
        'callback' => 'crud_criar',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('crud/v1', '/usuarios/(?P<id>\d+)', array(
        'methods' => 'PUT',
        'callback' => 'crud_atualizar',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('crud/v1', '/usuarios/(?P<id>\d+)', array(
        'methods' => 'DELETE',
        'callback' => 'crud_deletar',
        'permission_callback' => '__return_true',
    ));
});

// CORS
add_action('init', function() {
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
        status_header(200);
        exit();
    }
});

add_filter('rest_pre_serve_request', function($served) {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    return $served;
});

// Formata usuario
function crud_formatar($post) {
    return array(
        'id' => $post->ID,
        'nome' => $post->post_title,
        'email' => get_post_meta($post->ID, 'email', true),
        'cpf' => get_post_meta($post->ID, 'cpf', true),
        'dataNascimento' => get_post_meta($post->ID, 'data_nascimento', true),
        'avatar' => get_post_meta($post->ID, 'avatar', true),
        'criadoEm' => get_the_date('d/m/Y', $post->ID),
    );
}

function crud_listar() {
    $q = new WP_Query(array(
        'post_type' => 'usuario',
        'posts_per_page' => -1,
        'post_status' => 'publish',
        'orderby' => 'date',
        'order' => 'DESC',
    ));
    $lista = array();
    foreach ($q->posts as $p) {
        $lista[] = crud_formatar($p);
    }
    return rest_ensure_response($lista);
}

function crud_criar($req) {
    $p = $req->get_json_params();
    if (empty($p['nome'])) {
        return new WP_Error('erro', 'Nome obrigatorio', array('status' => 400));
    }
    $id = wp_insert_post(array(
        'post_title' => sanitize_text_field($p['nome']),
        'post_type' => 'usuario',
        'post_status' => 'publish',
    ));
    if (is_wp_error($id)) {
        return new WP_Error('erro', 'Erro ao criar', array('status' => 500));
    }
    if (!empty($p['email'])) update_post_meta($id, 'email', sanitize_email($p['email']));
    if (!empty($p['senha'])) update_post_meta($id, 'senha', wp_hash_password($p['senha']));
    if (!empty($p['cpf'])) update_post_meta($id, 'cpf', sanitize_text_field($p['cpf']));
    if (!empty($p['dataNascimento'])) update_post_meta($id, 'data_nascimento', sanitize_text_field($p['dataNascimento']));
    if (!empty($p['avatar'])) update_post_meta($id, 'avatar', esc_url_raw($p['avatar']));
    return rest_ensure_response(array('data' => crud_formatar(get_post($id))), 201);
}

function crud_atualizar($req) {
    $id = intval($req['id']);
    $post = get_post($id);
    if (!$post || $post->post_type !== 'usuario') {
        return new WP_Error('erro', 'Nao encontrado', array('status' => 404));
    }
    $p = $req->get_json_params();
    if (!empty($p['nome'])) wp_update_post(array('ID' => $id, 'post_title' => sanitize_text_field($p['nome'])));
    $mapa = array('email' => 'email', 'cpf' => 'cpf', 'dataNascimento' => 'data_nascimento', 'avatar' => 'avatar');
    foreach ($mapa as $k => $m) {
        if (isset($p[$k])) update_post_meta($id, $m, sanitize_text_field($p[$k]));
    }
    if (!empty($p['senha'])) update_post_meta($id, 'senha', wp_hash_password($p['senha']));
    return rest_ensure_response(array('data' => crud_formatar(get_post($id))));
}

function crud_deletar($req) {
    $id = intval($req['id']);
    $post = get_post($id);
    if (!$post || $post->post_type !== 'usuario') {
        return new WP_Error('erro', 'Nao encontrado', array('status' => 404));
    }
    wp_delete_post($id, true);
    return rest_ensure_response(array('id' => $id, 'mensagem' => 'Deletado'));
}

// Dados de exemplo
function crud_inserir_exemplos() {
    $q = new WP_Query(array('post_type' => 'usuario', 'posts_per_page' => 1));
    if ($q->found_posts > 0) return;

    $exemplos = array(
        array('nome' => 'Ana Carolina Mendes', 'email' => 'ana.mendes@gmail.com', 'senha' => '123456', 'cpf' => '529.982.247-25', 'dataNascimento' => '1995-03-15', 'avatar' => 'https://picsum.photos/seed/ana42/200/200.jpg'),
        array('nome' => 'Rafael Oliveira', 'email' => 'rafael.oliveira@hotmail.com', 'senha' => '123456', 'cpf' => '123.456.789-09', 'dataNascimento' => '1988-07-22', 'avatar' => 'https://picsum.photos/seed/rafael88/200/200.jpg'),
        array('nome' => 'Juliana Ferreira', 'email' => 'ju.ferreira@gmail.com', 'senha' => '123456', 'cpf' => '456.789.123-00', 'dataNascimento' => '1992-11-08', 'avatar' => ''),
    );

    foreach ($exemplos as $ex) {
        $id = wp_insert_post(array('post_title' => $ex['nome'], 'post_type' => 'usuario', 'post_status' => 'publish'));
        if (!is_wp_error($id)) {
            update_post_meta($id, 'email', $ex['email']);
            update_post_meta($id, 'senha', wp_hash_password($ex['senha']));
            update_post_meta($id, 'cpf', $ex['cpf']);
            update_post_meta($id, 'data_nascimento', $ex['dataNascimento']);
            update_post_meta($id, 'avatar', $ex['avatar']);
        }
    }
}
add_action('wp_loaded', 'crud_inserir_exemplos');