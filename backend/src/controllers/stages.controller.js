
const { Stage } = require('../models');

exports.findAll = async (req, res) => {
    try {
        const stages = await Stage.findAll({ order: [['order_index', 'ASC']] });
        res.json(stages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
