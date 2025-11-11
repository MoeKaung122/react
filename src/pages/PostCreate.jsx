import React from "react";
import Form from "@/components/ui/Form";
import paths from "@/utils/path";
import { Link } from "react-router-dom";

const PostCreate = () => {
  const fields = [
    { name: "title", label: "Title", type: "text", required: true },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      rows: 4,
      required: true,
    },
    { name: "image", label: "Image", type: "file", accept: "image/*" },
    {
      name: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "tech", label: "Tech" },
        { value: "news", label: "News" },
        { value: "lifestyle", label: "Lifestyle" },
      ],
    },
  ];

  const handleFormSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Form submitted successfully!");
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
      <Form fields={fields} onSubmit={handleFormSubmit} buttonLabel="Create" />
    </div>
  );
};

export default PostCreate;
