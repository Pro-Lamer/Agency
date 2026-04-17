export function notFoundMiddleware(_req, res) {
    res.status(404).json({
        success: false,
        message: 'Маршрут не найден',
    });
}
