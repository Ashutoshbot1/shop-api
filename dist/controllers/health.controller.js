export const healthCheck = (_req, res) => {
    res.status(200).send({
        status: "ok",
        message: "Api is healthy!",
    });
};
