<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "conexao.php";

$sql = "SELECT * FROM `perguntas`";

$result = $conn->query($sql);

$dados = [];

while($row = $result->fetch_assoc()){
    $dados[] = $row;
}

echo json_encode($dados);

$conn->close();