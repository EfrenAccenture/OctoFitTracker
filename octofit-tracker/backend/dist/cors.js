const isAllowedOrigin = (origin) => {
    if (!origin) {
        return true;
    }
    return (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
        /^https:\/\/.+\.app\.github\.dev$/.test(origin));
};
export const corsOptions = {
    origin(origin, callback) {
        if (isAllowedOrigin(origin)) {
            callback(null, true);
            return;
        }
        callback(new Error(`Origin not allowed: ${origin ?? 'unknown'}`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
};
