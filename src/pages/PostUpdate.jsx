import React, { useState } from "react";
import InputBox from "@/components/ui/InputBox";
import { toast } from "sonner";
import paths from "@/utils/path";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import { FaSpinner } from "react-icons/fa";

const PostUpdate = () => {
  const oldData = {
    id: 1,
    title: "Old Post Title",
    description: "This is the old description for this post.",
    category: "tech",
  };

  const [formData, setFormData] = useState({
    title: oldData.title,
    description: oldData.description,
    image: null,
    category: oldData.category,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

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
    if (!formData.category.trim()) newErrors.category = "Category is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    try {
      setLoading(true);
      console.log("Updated Data:", formData);

      toast.success("Post updated successfully!");
    } catch (error) {
      toast.error("Something went wrong while updating the post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">Update Post</h2>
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
          required
          error={errors.title}
        />

        <InputBox
          label="Description"
          name="description"
          type="textarea"
          rows={4}
          value={formData.description}
          onChange={handleChange}
          required
          error={errors.description}
        />

        <InputBox
          label="Replace Image (optional)"
          name="image"
          type="file"
          accept="image/*"
          onChange={handleChange}
        />

        <InputBox
          label="Category"
          name="category"
          type="select"
          value={formData.category}
          onChange={handleChange}
          options={[
            { value: "tech", label: "Tech" },
            { value: "news", label: "News" },
            { value: "lifestyle", label: "Lifestyle" },
          ]}
          required
          error={errors.category}
        />

        <Button type="submit" disabled={loading}>
          {loading ? (
            <FaSpinner size={20} className="animate-spin" />
          ) : (
            "Update"
          )}
        </Button>
      </form>
    </div>
  );
};

export default PostUpdate;
