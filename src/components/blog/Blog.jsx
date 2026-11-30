import React, { memo } from 'react'
import "./Blog.modules.css";
import Blogcard from './blogcard/Blogcard';

const BLOG_POSTS = [
  {
    images: "/images/blog1.jpg",
    name: "Tips for Maintaining a Healthy Heart in Daily Life",
    about: "A healthy heart is the key to a long and active life. Regular exercise, abalanced diet, stress management, and routine health checkups can greatly reduce the risk of heart-related diseases.",
    icon1: "deepak",
    icon2: "28372",
    icon3: "321",
  },
  {
    images: "/images/blog2.jpg",
    name: " Why Regular Health Checkups Are Important",
    about: "Regular medical checkups help in early detection of diseases and preventserious health complications. Timely diagnosis ensures better treatment and long-term health benefits for you and your family.",
    icon1: "suman",
    icon2: "46889",
    icon3: "621",
  },
  {
    images: "/images/blog3.jpg",
    name: "How to Boost Your Immunity Naturally",
    about: "Building a strong immune system is essential for fighting infections.Healthy food habits, proper sleep, hydration, and regular exercise play an important role in improving immunity naturally.",
    icon1: "kunal",
    icon2: "92356",
    icon3: "927",
  },
];

function Blog() {
  return (
    <div id='blog_box'>
        <h2>BLOG POST</h2>
        
        <h1 className='display-3 fw-bold'>Our Latest Medical <br /> Blog Posts</h1>


        <div id="blog-card">
            {BLOG_POSTS.map((post) => (
              <Blogcard
                key={post.icon1}
                images={post.images}
                name={post.name}
                about={post.about}
                icon1={post.icon1}
                icon2={post.icon2}
                icon3={post.icon3}
              />
            ))}
        </div>
    </div>
  )
}

export default memo(Blog);
