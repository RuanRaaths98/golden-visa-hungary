import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, ArrowRight, User, Tag } from "lucide-react";
import { useEffect } from "react";
import img1 from '../assets/IMG1.webp'
import img2 from '../assets/IMG2.webp'
import img3 from '../assets/IMG3.webp'
const BlogCard = ({ post, onClick }) => (
  <div
    className="border border-gray-700 bg-gradient-to-b from-gray-900/30 to-black/30 backdrop-blur-sm rounded-2xl overflow-hidden hover:shadow-lg duration-300 cursor-pointer hover:shadow-[#D9B438]/10 hover:scale-105 transition-transform hover:duration-300"
    onClick={() => onClick(post.slug)}
  >
    <div className="relative">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-48 object-cover"
      />
      {/* <div className="absolute top-4 left-4">
        <span className="bg-VrBlue text-white px-3 py-1 rounded-full text-sm font-medium">
          {post.category}
        </span>
      </div> */}
    </div>

    <div className="p-6">
    
      <h3 className="text-xl font-bold mb-3 line-clamp-2 tracking-wider" style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}>
        {post.title}
      </h3>

      <p className="text-gray-300 mb-4 line-clamp-3">{post.excerpt}</p>

      <div className="flex items-center justify-between">
        <button className="bg-[#D9B438] font-medium flex items-center rounded-full px-3 py-1 text-black">
          Read More
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  </div>
);

const BlogSection = ({shouldShow}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const blogPosts = [
    {
      slug: "Hungary-Golden-Visa-Complete-Guide",
      title: "Hungary Golden Visa 2025: Complete Guide to +-R5Million EU Residency Investment",
      excerpt:
        "Why Hungary's Golden Visa is Europe's Best-Kept Secret for Wealthy Investors.",
      image: img1,
      category: "Visa Guides",
    },
    {
      slug: "Hungary-Golden-Visa-Investment-Strategy",
      title: "Hungary Golden Visa Investment Strategy: Maximizing Returns While Securing EU Residency",
      excerpt:
        "The Smart Investor's Guide to Hungary's +-R5Million Residency Program.",
      image: img2,
      category: "Interview Tips",
     
    },
    {
      slug: "Hungary-Golden-Visa-for-Families",
      title: "Hungary Golden Visa for Families: Securing Your Children's European Future for +-R5Million",
      excerpt:
        "Why Forward-Thinking Parents Are Choosing Hungary's Family-Friendly Golden Visa.",
      image: img3,
      category: "Application Guides",
    
    },
  ];

  const handleBlogClick = (slug) => {
    navigate(`/blog/${slug}`);
  };

  const handleViewAllBlogs = () => {
    navigate("/blog");
  };

  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-wider sm:text-4xl mb-4" style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}>
            Hungary Golden Visa Investor Guides
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            In-depth guides to securing EU residency through Hungary's +-R5Million investment program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} post={post} onClick={handleBlogClick} />
          ))}
        </div>

        {shouldShow && (
          <div className="text-center mt-12">
            <button
              className="bg-white text-white px-8 py-3 rounded-full font-medium hover:bg-VrBlueHover transition-colors inline-flex items-center"
              onClick={handleViewAllBlogs}
            >
              View All Visa Guides
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
