<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . "/conexao.php";

$dados = json_decode(file_get_contents("php://input"), true);

$pergunta = $dados["pergunta"];
$tipo = $dados["tipo"];

$sql = "INSERT INTO perguntas (pergunta, tipo) VALUES (?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $pergunta, $tipo);

if ($stmt->execute()) {
    echo json_encode([
        "sucesso" => true
    ]);
} else {
    echo json_encode([
        "sucesso" => false
    ]);
}

$stmt->close();
$conn->close();