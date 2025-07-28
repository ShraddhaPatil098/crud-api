const express = require('express');
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');

router.post('/', createBlog);             // Create
router.get('/', getAllBlogs);             // Read All
router.get('/:id', getBlogById);          // Read One
router.put('/:id', updateBlog);           // Update
router.delete('/:id', deleteBlog);        // Delete

module.exports = router;
https://github.com/ShraddhaPatil098/crud-api