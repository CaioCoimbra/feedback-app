import { NextApiRequest, NextApiResponse } from 'next';

export const bancoQuestoes = [
  {
    id: 1,
    pergunta: "Você sente que a empresa oferece um bom equilíbrio entre vida pessoal e profissional?",
    tipo: "boolean"
  },
  {
    id: 2,
    pergunta: "De 1 a 5, quão alinhado você se sente com os valores e a cultura da empresa?",
    tipo: "range5"
  },
  {
    id: 3,
    pergunta: "Qual a probabilidade de você recomendar a empresa como um excelente lugar para se trabalhar? (1 a 10)",
    tipo: "range10"
  },
  {
    id: 4,
    pergunta: "Você tem acesso a todas as ferramentas e recursos necessários para realizar seu trabalho com eficiência?",
    tipo: "boolean"
  },
  {
    id: 5,
    pergunta: "De 1 a 5, quão clara e transparente é a comunicação da liderança com a sua equipe?",
    tipo: "range5"
  },
  {
    id: 6,
    pergunta: "Qual a probabilidade de você se ver crescendo profissionalmente dentro da empresa nos próximos dois anos? (1 a 10)",
    tipo: "range10"
  }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    return res.status(200).json(bancoQuestoes);
  }
  
  return res.status(405).json({ message: 'Método não permitido' });
}