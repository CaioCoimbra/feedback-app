<?php

$host = "";
$banco = "u403657138_feedback";
$usuario = "u403657138_feedback";
$senha = "SenhaTemp601";

$conn = new mysqli($host, $usuario, $senha, $banco);

if ($conn->connect_error) {
    die(json_encode([
        "erro" => "Falha na conexão"
    ]));
}

$conn->set_charset("utf8");