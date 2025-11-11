import React from "react";
import Form from "@/components/ui/Form";
import paths from "@/utils/path";
import { Link } from "react-router-dom";

const PostUpdate = () => {
  const oldData = {
    id: 1,
    title: "Old Post Title",
    description: "This is the old description for this post.",
    category: "tech",
  };

  const fields = [
    {
      name: "title",
      label: "Title",
      type: "text",
      required: true,
      defaultValue: oldData.title,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      rows: 4,
      required: true,
      defaultValue: oldData.description,
    },
    {
      name: "image",
      label: "Replace Image (optional)",
      type: "file",
      accept: "image/*",
    },
    {
      name: "category",
      label: "Category",
      type: "select",
      defaultValue: oldData.category,
      options: [
        { value: "tech", label: "Tech" },
        { value: "news", label: "News" },
        { value: "lifestyle", label: "Lifestyle" },
      ],
    },
  ];

  const handleFormSubmit = (data) => {
    console.log("Updated data:", data);
    alert("Post updated successfully!");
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
      <Form fields={fields} onSubmit={handleFormSubmit} buttonLabel="Update" />
    </div>
  );
};

export default PostUpdate;
