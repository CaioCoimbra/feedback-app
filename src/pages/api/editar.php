<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . "/conexao.php";

$dados = json_decode(file_get_contents("php://input"), true);

if (!isset($dados["id"])) {
    echo json_encode(["sucesso" => false, "erro" => "ID não enviado"]);
    exit;
}

$id = $dados["id"];
$pergunta = $dados["pergunta"];
$tipo = $dados["tipo"];

$sql = "UPDATE perguntas 
        SET pergunta = ?, tipo = ? 
        WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sii", $pergunta, $tipo, $id);

$ok = $stmt->execute();

echo json_encode([
    "sucesso" => $ok
]);

$stmt->close();
$conn->close();