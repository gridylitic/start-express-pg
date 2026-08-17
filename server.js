// The application: an Express app, the two demo routes mounted from the
// router, and one error handler through which every failure answers in the
// same JSON shape. Your first checkpoint builds on exactly this skeleton.
const express = require("express");

const api = require("./routes/api");

const app = express();
app.use(express.json());
app.use("/api", api);

// Unknown paths answer JSON too - the whole service speaks one format.
app.use((req, res) => {
  res.status(404).json({ error: "not_found", message: `No route for ${req.method} ${req.path}.` });
});

// The centralised error handler. Routes never build their own error
// responses - they call next(err), and every failure lands here so the JSON
// shape stays consistent across the whole service.
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.code || "internal_error",
    message: err.publicMessage || "Something went wrong on the server.",
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`start-express-pg listening on http://localhost:${port}`);
});
