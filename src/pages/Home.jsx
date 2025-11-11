import Card from "@/components/ui/Card";
import posts from "@/fixtures/posts";
import React from "react";

const Home = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-3 lg:gap-4">
      {posts.map((post) => {
        return (
          <Card
            key={post.id}
            title={post.title}
            description={post.description}
            image={post.image}
            buttonText="Read More"
          />
        );
      })}
    </div>
  );
};

export default Home;
