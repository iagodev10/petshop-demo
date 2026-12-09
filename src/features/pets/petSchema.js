import { z } from 'zod';

// As regras do formulário. O Zod confere cada campo e devolve a mensagem de erro.
export const petSchema = z.object({
  nome: z.string().trim().min(2, 'Informe o nome do pet'),
  especie: z.enum(['cao', 'gato'], { message: 'Escolha cão ou gato' }),
  raca: z.string().trim().min(2, 'Informe a raça (ou SRD)'),
  porte: z.enum(['pequeno', 'medio', 'grande'], { message: 'Escolha o porte do pet' }),
  idade: z
    .string()
    .min(1, 'Informe a idade')
    .refine((valor) => {
      const numero = Number(valor);
      return Number.isInteger(numero) && numero >= 0 && numero <= 30;
    }, 'Use um número inteiro de 0 a 30'),
  observacoes: z.string().max(300, 'Máximo de 300 caracteres'),
  foto: z.string(),
  tutorNome: z.string().trim().min(2, 'Informe seu nome'),
  tutorTelefone: z.string().refine((valor) => {
    const digitos = valor.replace(/\D/g, '');
    return digitos.length === 10 || digitos.length === 11;
  }, 'Informe o DDD e o número'),
});