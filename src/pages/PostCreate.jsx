import React, { useState } from "react";
import { Link } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { toast } from "sonner";
import paths from "@/utils/path";
import Button from "@/components/ui/Button";
import { FaSpinner } from "react-icons/fa";

const PostCreate = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
    category: "",
  });

  const [errors, setErrors] = useState({});

  const categories = [
    { value: "tech", label: "Tech" },
    { value: "news", label: "News" },
    { value: "lifestyle", label: "Lifestyle" },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.description.trim())
      newErrors.description = "Description is required.";
    if (!formData.category) newErrors.category = "Please select a category.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    console.log("Form Data Submitted:", formData);
    toast.success("Post created successfully!");

    setFormData({ title: "", description: "", image: null, category: "" });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">Create New Post</h2>
        <Link
          to={paths.postList}
          className="bg-black hover:bg-gray-700 transition-all duration-300 px-4 py-2 rounded-sm text-white"
        >
          Go Back
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-xl border border-gray-100 transition-all duration-300"
      >
        <InputBox
          label="Title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          required
        />

        <InputBox
          label="Description"
          name="description"
          type="textarea"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          error={errors.description}
          required
        />

        <InputBox
          label="Image"
          name="image"
          type="file"
          onChange={handleChange}
          accept="image/*"
        />

        <InputBox
          label="Category"
          name="category"
          type="select"
          value={formData.category}
          onChange={handleChange}
          options={categories}
          error={errors.category}
          required
        />

        <Button type="submit" disabled={loading}>
          {loading ? (
            <FaSpinner size={20} className="animate-spin" />
          ) : (
            "Create"
          )}
        </Button>
      </form>
    </div>
  );
};

export default PostCreate;
