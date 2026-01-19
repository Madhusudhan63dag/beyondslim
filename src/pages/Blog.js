import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { blogData } from '../utility/data';
import { Link } from 'react-router-dom';
import { blogSlugs } from '../utils/urlSlugs';
import { Helmet } from 'react-helmet-async';

// CardImage: renders nothing if src is missing or the image fails to load
const CardImage = ({ src, alt, className, wrapperClassName }) => {
  const [ok, setOk] = useState(Boolean(src));
  if (!ok) return null;

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setOk(false)}
      />
    </div>
  );
};

const Blog = () => {
  // Map blog data to slugs by id
  const getBlogSlug = (id) => {
    const entry = Object.values(blogSlugs || {}).find(s => s && s.id === id);
    return entry?.slug || String(id);
  };

  return (
    <>
      <Helmet>
        <title>Blog - Beyond Slim</title>
        <meta
          name="description"
          content="Read our latest articles about health, wellness, and weight management."
        />
        <link rel="canonical" href={`${window.location.origin}/blogs`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 pt-24">
        <div className="px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Beyond Slim Blog
            </h1>
            <p className="text-lg text-gray-600">
              Discover tips, insights, and the latest research about natural weight loss and healthy living.
            </p>
          </motion.div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogData.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image: hide wrapper if no image or if it fails to load */}
                <CardImage
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  wrapperClassName="h-48 overflow-hidden"
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />

                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm text-gray-500">
                      {post.readTime || '5 min read'}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <Link
                      to={`/blogs/${post.slug || getBlogSlug(post.id)}`}
                      className="text-blue-600 font-medium hover:text-blue-700"
                    >
                      Read more →
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;



// import React from 'react';
// import { motion } from 'framer-motion';
// import { blogData } from '../utility/data';
// import { Link } from 'react-router-dom';
// import { blogSlugs } from '../utils/urlSlugs';
// import { Helmet } from 'react-helmet-async';

// const Blog = () => {
//   // Map blog data to slugs
//   const getBlogSlug = (id) => {
//     const slugEntry = Object.values(blogSlugs).find(slug => slug.id === id);
//     return slugEntry ? slugEntry.slug : id.toString();
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Blog - Beyond Slim</title>
//         <meta name="description" content="Read our latest articles about health, wellness, and weight management." />
//         <link rel="canonical" href={`${window.location.origin}/blogs`} />
//       </Helmet>
//       <div className="min-h-screen bg-gray-50 pt-24">
//       <div className=" px-4 py-12">
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Beyond Slim Blog
//           </h1>
//           <p className="text-lg text-gray-600">
//             Discover tips, insights, and the latest research about natural weight loss and healthy living.
//           </p>
//         </motion.div>

//         {/* Blog Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {blogData.map((post, index) => (
//             <motion.article
//               key={post.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
//             >
//               <div className="h-48 overflow-hidden">
//                 {/* <img
//                   src={post.image}
//                   alt={post.title}
//                   className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
//                 /> */}
//                 {post.image && (
//                   <img
//                     src={post.image}
//                     alt={post.title}
//                     className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
//                   />
//                 )}
//               </div>
//               <div className="p-6">
//                 <div className="flex items-center gap-4 mb-4">
//                   <span className="text-sm text-gray-500">{post.readTime}</span>
//                 </div>
//                 <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
//                 <p className="text-gray-600 mb-4">{post.excerpt}</p>
//                 <div className="flex items-center justify-between">
//                   <Link
//                     to={`/blogs/${getBlogSlug(post.slug)}`}
//                     className="text-blue-600 font-medium hover:text-blue-700"
//                   >
//                     Read more →
//                   </Link>
//                 </div>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </div>
//     </>
//   );
// };

// export default Blog;
