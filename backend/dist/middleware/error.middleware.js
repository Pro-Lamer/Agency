import { ZodError } from 'zod';
export function errorMiddleware(error, _req, res, _next) {
    if (error instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: error.issues[0]?.message || 'Ошибка валидации',
        });
    }
    return res.status(500).json({
        success: false,
        message: 'Внутренняя ошибка сервера',
    });
}
