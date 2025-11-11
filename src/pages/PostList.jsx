import Table from "@/components/ui/Table";
import posts from "@/fixtures/posts";
import paths from "@/utils/path";
import React from "react";
import { Link } from "react-router-dom";

const PostList = () => {
  const columns = [
    { header: "ID", accessor: "id" },
    {
      header: "Image",
      render: (row) => (
        <img
          src={row.image}
          alt={row.title}
          className="w-20 h-20 object-cover rounded-md border"
        />
      ),
    },
    { header: "Title", accessor: "title" },
    { header: "Description", accessor: "description" },
    {
      header: "Actions",
      render: (row) => (
        <div className="flex gap-3">
          <Link
            to={`/post/update/${row.id}`}
            className="text-white hover:bg-blue-800 bg-blue-600 rounded-md px-4 py-2 cursor-pointer font-medium"
          >
            Edit
          </Link>
          <button className="text-white hover:bg-red-800 bg-red-600 rounded-md px-4 py-2 cursor-pointer font-medium">
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">Post List</h2>
        <Link
          to={paths.postCreate}
          className="bg-black hover:bg-gray-700 transition-all duration-300 px-4 py-2 rounded-sm text-white"
        >
          + Add New Post
        </Link>
      </div>
      <Table columns={columns} data={posts} />
    </div>
  );
};

export default PostList;
