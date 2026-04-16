const handleError = (err, res) => {
  
  if (err.name === "ValidationError") {
    const errors = {};

    for (let field in err.errors) {
      errors[field] = err.errors[field].message;
    }

    return res.status(422).json(errors);
  }


  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  res.status(500).json({ error: err.message });
};

module.exports = handleError;