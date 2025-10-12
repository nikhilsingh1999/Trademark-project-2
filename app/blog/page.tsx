"use client"
import { useState } from 'react';
import { Calendar, User, ArrowRight, ArrowLeft, Scale, FileText, Briefcase, BookOpen, TrendingUp } from 'lucide-react';

// Static blog data
const blogData = [
  {
    id: 1,
    title: "Complete Guide to Trademark Registration in India",
    excerpt: "Learn everything about trademark registration process, benefits, and requirements for protecting your brand in India.",
    content: `
      <h2>Why Trademark Registration Matters</h2>
      <p>Trademark registration is crucial for protecting your brand identity and business reputation. It provides legal protection against unauthorized use of your brand name, logo, or tagline.</p>
      
      <h2>Benefits of Trademark Registration</h2>
      <p>Registered trademarks offer exclusive rights to use your brand elements, nationwide protection, and legal recourse against infringement. It adds credibility to your business and increases brand value.</p>
      
      <h2>Registration Process</h2>
      <p>The trademark registration process involves conducting a trademark search, filing an application with the Trademark Registry, examination by the registrar, publication in the Trademark Journal, and finally registration upon successful opposition period.</p>
      
      <h2>Documents Required</h2>
      <p>You'll need applicant details, business registration documents, trademark representation, and proof of use or intent to use. The process typically takes 12-18 months for completion.</p>
      
      <h2>Maintenance and Renewal</h2>
      <p>Once registered, trademarks are valid for 10 years and can be renewed indefinitely. Regular monitoring and enforcement of your trademark rights is essential for maintaining protection.</p>
    `,
    category: "Trademark",
    author: "Legal Expert",
    date: "Oct 5, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
  },
  {
    id: 2,
    title: "GST Filing: Essential Tips for Small Businesses",
    excerpt: "Navigate GST compliance with confidence. Key insights on filing returns, claiming input tax credit, and avoiding penalties.",
    content: `
      <h2>Understanding GST Basics</h2>
      <p>Goods and Services Tax (GST) is a comprehensive indirect tax levied on the supply of goods and services. Small businesses must understand their GST obligations to ensure compliance and avoid penalties.</p>
      
      <h2>GST Registration Requirements</h2>
      <p>Businesses with annual turnover exceeding Rs. 40 lakhs (Rs. 20 lakhs for special category states) must register for GST. Voluntary registration is also available for businesses below this threshold.</p>
      
      <h2>Types of GST Returns</h2>
      <p>Common GST returns include GSTR-1 (outward supplies), GSTR-3B (summary return), and annual returns. The frequency depends on your business turnover and registration type.</p>
      
      <h2>Input Tax Credit</h2>
      <p>Claim input tax credit on business purchases to reduce your GST liability. Maintain proper documentation and ensure supplier compliance for seamless credit claims.</p>
      
      <h2>Common Mistakes to Avoid</h2>
      <p>Late filing, incorrect invoice details, mismatched returns, and improper documentation can lead to penalties. Use GST software and maintain regular compliance schedules to avoid these issues.</p>
    `,
    category: "Taxation",
    author: "Tax Consultant",
    date: "Oct 3, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80"
  },
  {
    id: 3,
    title: "Private Limited Company Registration: Step-by-Step Process",
    excerpt: "Everything you need to know about registering a private limited company, from documentation to post-incorporation compliance.",
    content: `
      <h2>Why Choose Private Limited Company</h2>
      <p>Private limited companies offer limited liability protection, easier access to funding, separate legal entity status, and enhanced credibility. It's the preferred structure for startups and growing businesses.</p>
      
      <h2>Eligibility and Requirements</h2>
      <p>You need a minimum of 2 directors and 2 shareholders (can be the same persons), with at least one director being an Indian resident. Maximum limit is 200 shareholders.</p>
      
      <h2>Registration Process</h2>
      <p>Obtain Digital Signature Certificate (DSC) for directors, acquire Director Identification Number (DIN), reserve company name through RUN service, file incorporation documents via SPICe+ form, and receive Certificate of Incorporation.</p>
      
      <h2>Documents Required</h2>
      <p>PAN and Aadhaar of directors and shareholders, address proof, passport-size photographs, registered office proof, and MOA/AOA. Professional assistance ensures smooth processing.</p>
      
      <h2>Post-Incorporation Compliance</h2>
      <p>After incorporation, complete mandatory registrations like GST, PF, ESI if applicable. Maintain statutory registers, conduct board meetings, file annual returns, and ensure tax compliance.</p>
    `,
    category: "Company Registration",
    author: "Business Advisor",
    date: "Oct 1, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80"
  },
  {
    id: 4,
    title: "ITR Filing Deadline: What You Need to Know",
    excerpt: "Don't miss the ITR filing deadline. Understand different ITR forms, deductions available, and consequences of late filing.",
    content: `
      <h2>ITR Filing Deadlines</h2>
      <p>Individual taxpayers must file ITR by July 31st for the previous financial year. Businesses requiring audit have an extended deadline of October 31st. Late filing attracts penalties and loss of certain benefits.</p>
      
      <h2>Choosing the Right ITR Form</h2>
      <p>ITR-1 (Sahaj) for salaried individuals, ITR-2 for capital gains income, ITR-3 for business professionals, and ITR-4 (Sugam) for presumptive taxation. Select based on your income sources.</p>
      
      <h2>Deductions Under Section 80C and Others</h2>
      <p>Maximize tax savings through deductions on EPF, PPF, life insurance, home loan principal, ELSS, and children's tuition fees. Section 80D covers health insurance premiums, while 80E allows education loan interest deduction.</p>
      
      <h2>Documentation Required</h2>
      <p>Form 16 from employer, bank statements, investment proofs, TDS certificates, Form 26AS, capital gains statements, and rental income details. Organize documents throughout the year for hassle-free filing.</p>
      
      <h2>Consequences of Late Filing</h2>
      <p>Late filing penalty up to Rs. 10,000, loss of carry forward losses, interest on unpaid taxes, and potential scrutiny from tax authorities. File on time even if you have no tax liability.</p>
    `,
    category: "Taxation",
    author: "Tax Expert",
    date: "Sep 28, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80"
  },
  {
    id: 5,
    title: "FSSAI License: Requirements for Food Businesses",
    excerpt: "Comprehensive guide to obtaining FSSAI registration and license for your food business in India.",
    content: `
      <h2>What is FSSAI License</h2>
      <p>Food Safety and Standards Authority of India (FSSAI) license is mandatory for all food businesses in India. It ensures food safety standards and builds consumer trust in your products.</p>
      
      <h2>Types of FSSAI License</h2>
      <p>Basic Registration for small businesses with turnover up to Rs. 12 lakhs, State License for medium businesses up to Rs. 20 crores, and Central License for large manufacturers and importers above Rs. 20 crores.</p>
      
      <h2>Who Needs FSSAI License</h2>
      <p>Food manufacturers, processors, transporters, distributors, restaurants, cloud kitchens, caterers, food vending agencies, and e-commerce food businesses all require FSSAI registration.</p>
      
      <h2>Application Process</h2>
      <p>Register on FSSAI portal, select appropriate license category, fill Form A or B based on category, upload required documents, pay fees, and receive license within 30-60 days upon approval.</p>
      
      <h2>Compliance Requirements</h2>
      <p>Display FSSAI license number prominently, maintain hygiene standards, regular testing of food samples, proper labeling, and annual renewal. Non-compliance can result in heavy penalties and business closure.</p>
    `,
    category: "Licensing",
    author: "Food Safety Consultant",
    date: "Sep 25, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
  },
  {
    id: 6,
    title: "Patent Registration: Protecting Your Innovation",
    excerpt: "Learn how to patent your invention, understand patent types, and navigate the registration process in India.",
    content: `
      <h2>Understanding Patents</h2>
      <p>A patent grants exclusive rights to inventors for their inventions, preventing others from making, using, or selling the patented invention without permission. It's valid for 20 years from filing date.</p>
      
      <h2>Types of Patents</h2>
      <p>Utility patents for new processes or machines, design patents for ornamental designs, and plant patents for new plant varieties. In India, software and business methods have limited patentability.</p>
      
      <h2>Patentability Criteria</h2>
      <p>Your invention must be novel, non-obvious, and have industrial application. Conduct thorough prior art search before filing to ensure novelty and avoid rejection.</p>
      
      <h2>Patent Application Process</h2>
      <p>File provisional or complete specification, publication after 18 months, request examination within 48 months, respond to objections, and receive patent grant. The process typically takes 3-5 years.</p>
      
      <h2>Benefits of Patent Protection</h2>
      <p>Exclusive commercial rights, competitive advantage, licensing opportunities, increased business valuation, and deterrent against infringement. Patents are valuable intellectual property assets for businesses.</p>
    `,
    category: "Patent",
    author: "IP Attorney",
    date: "Sep 22, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
  }
];

const categories = ["All", "Trademark", "Taxation", "Company Registration", "Licensing", "Patent"];

const BlogListingPage = ({ onBlogSelect }: any) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const filteredBlogs = selectedCategory === "All" 
    ? blogData 
    : blogData.filter(blog => blog.category === selectedCategory);

  const getCategoryIcon = (category: any) => {
    switch(category) {
      case "Trademark": return <Scale className="w-4 h-4" />;
      case "Taxation": return <FileText className="w-4 h-4" />;
      case "Company Registration": return <Briefcase className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative bg-[#071B34] text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B34] to-[#0a2847] opacity-90"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#EAB308]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EAB308]/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#EAB308]/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <BookOpen className="w-5 h-5 text-[#EAB308]" />
            <span className="text-[#EAB308] font-semibold text-sm">Knowledge Hub</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Legal Insights & <span className="text-[#EAB308]">Updates</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            Stay informed with expert articles on trademark, taxation, company registration, and more
          </p>
          <div className="flex items-center gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#EAB308]" />
              <span className="text-gray-300">Weekly Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-[#EAB308]" />
              <span className="text-gray-300">Expert Authors</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full whitespace-nowrap transition-all font-medium ${
                  selectedCategory === category
                    ? 'bg-[#EAB308] text-[#071B34] shadow-lg shadow-[#EAB308]/30 scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200 hover:border-[#EAB308]/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map(blog => (
            <article 
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group border border-gray-100"
              onClick={() => onBlogSelect(blog)}
            >
              <div className="relative overflow-hidden h-56">
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#EAB308] text-[#071B34] px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                    {getCategoryIcon(blog.category)}
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="text-xl font-bold text-[#071B34] mb-3 group-hover:text-[#EAB308] transition-colors line-clamp-2 leading-snug">
                  {blog.title}
                </h2>
                
                <p className="text-gray-600 mb-5 line-clamp-2 text-sm leading-relaxed">
                  {blog.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-5 pb-5 border-b border-gray-100">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {blog.date}
                  </span>
                  <span className="font-medium">{blog.readTime}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-8 h-8 bg-[#EAB308]/10 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-[#EAB308]" />
                    </div>
                    <span className="font-medium">{blog.author}</span>
                  </span>
                  <span className="text-[#EAB308] flex items-center gap-1.5 font-bold text-sm group-hover:gap-2.5 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

const BlogDetailPage = ({ blog, onBack }: any) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section with Background Image */}
      <div className="relative h-[450px] md:h-[550px] overflow-hidden">
        <img 
          src={blog.image} 
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B34] via-[#071B34]/80 to-[#071B34]/40" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={onBack}
              className="group flex items-center gap-2 text-white hover:text-[#EAB308] mb-6 transition-all bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Blogs</span>
            </button>
            
            <span className="inline-flex items-center gap-2 bg-[#EAB308] text-[#071B34] px-5 py-2.5 rounded-full text-sm font-bold mb-6 shadow-lg">
              <Scale className="w-4 h-4" />
              {blog.category}
            </span>
            
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-gray-200">
              <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <User className="w-5 h-5 text-[#EAB308]" />
                <span className="font-medium">{blog.author}</span>
              </span>
              <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Calendar className="w-5 h-5 text-[#EAB308]" />
                <span className="font-medium">{blog.date}</span>
              </span>
              <span className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full font-medium">{blog.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <div 
          className="prose prose-lg max-w-none
            prose-headings:text-[#071B34] prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
            prose-a:text-[#EAB308] prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Call to Action */}
        <div className="mt-12 p-8 bg-[#071B34] rounded-lg text-white">
          <h3 className="text-2xl font-bold mb-4">Need Professional Assistance?</h3>
          <p className="text-gray-300 mb-6">
            Our legal experts are here to help you with all your {blog.category.toLowerCase()} needs. 
            Get personalized guidance and ensure complete compliance.
          </p>
          <button className="bg-[#EAB308] text-[#071B34] px-6 py-3 rounded-lg font-semibold hover:bg-[#d49d07] transition-colors">
            Contact Our Experts
          </button>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-[#071B34] mb-6">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogData
              .filter(b => b.id !== blog.id && b.category === blog.category)
              .slice(0, 2)
              .map(relatedBlog => (
                <div 
                  key={relatedBlog.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <h4 className="font-bold text-[#071B34] mb-2 hover:text-[#EAB308] transition-colors">
                    {relatedBlog.title}
                  </h4>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {relatedBlog.excerpt}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div>
      {selectedBlog ? (
        <BlogDetailPage 
          blog={selectedBlog} 
          onBack={() => setSelectedBlog(null)} 
        />
      ) : (
        <BlogListingPage onBlogSelect={setSelectedBlog} />
      )}
    </div>
  );
}