const Slider = require('../models/Slider');

// @desc    Get all slides
// @route   GET /api/slider
// @access  Public
exports.getSlides = async (req, res) => {
    try {
        const slides = await Slider.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: slides.length, data: slides });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Add a slide
// @route   POST /api/slider
// @access  Private (Teacher/Admin)
exports.addSlide = async (req, res) => {
    try {
        const { title, url, isEventBanner, eventDate, venue, description, clubName } = req.body;

        if (!url) {
            return res.status(400).json({ success: false, error: 'Image URL is required' });
        }

        const slide = await Slider.create({
            title,
            url,
            isEventBanner,
            eventDate,
            venue,
            description,
            clubName,
            user: req.user ? req.user.id : null
        });

        res.status(201).json({ success: true, data: slide });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete a slide
// @route   DELETE /api/slider/:id
// @access  Private (Teacher/Admin)
exports.deleteSlide = async (req, res) => {
    try {
        const slide = await Slider.findById(req.params.id);

        if (!slide) {
            return res.status(404).json({ success: false, error: 'Slide not found' });
        }

        await slide.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
