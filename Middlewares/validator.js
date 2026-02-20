const Joi = require("joi");
const createSchema = Joi.object({ task: Joi.string().min(3).max(100).required(), completed: Joi.boolean().default(false) });
const updateSchema = Joi.object({ task: Joi.string().min(3).max(100), completed: Joi.boolean() }).min(1);
const validateCreate = (req, res, next) => { const { error } = createSchema.validate(req.body);
if (error) { return res.status(400).json({ message: error.details[0].message }); }
next(); };
const validateUpdate = (req, res, next) => { const { error } = updateSchema.validate(req.body);
if (error) { return res.status(400).json({ message: error.details[0].message }); }
next(); };
module.exports = { validateCreate, validateUpdate };