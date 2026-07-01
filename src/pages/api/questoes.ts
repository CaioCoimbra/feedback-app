import { NextApiRequest, NextApiResponse } from 'next';
import { db } from "../../../lib/db"; 

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Método não permitido' });
    }

    try {
        const [rows] = await db.query('SELECT id, pergunta, tipo FROM perguntas ORDER BY id ASC');

        return res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Erro ao buscar questões do banco.' });
    }
}