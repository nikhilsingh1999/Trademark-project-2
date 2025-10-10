import Link from "next/link"

const ProfessionalSupport = () => {

  const services = [
    {
      heading: "Lawyers",
      subheading: "For contracts, notices, and litigation support.",
      image: "lawyer.jpg"
    },
    {
      heading: "Chartered Accountants(CA)",
      subheading: "For tax filings, audits, and financial planning.",
      image: "CA.jpg"
    },
    {
      heading: "Company Secretaries(CS)",
      subheading: "For regulatory compliance and governance",
      image: "css.jpg"
    }
  ];



  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-poppins font-bold text-deep-blue  mb-6 leading-tight">
            Professional Support on Demand
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We guide you through legal, financial, and compliance challenges.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white  shadow-lg overflow-hidden border border-black rounded-lg flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow items-center text-center gap-4">
                <h3 className="text-2xl font-bold text-gray-900">{service.heading}</h3>
                <p className="text-gray-600 leading-relaxed">{service.subheading}</p>
              </div>

              {/* Image & Button */}
              <div className="p-6 flex flex-col items-center gap-4">
                <img
                  src={service.image}
                  alt={service.heading}
                  className="w-full h-48 md:h-52 lg:h-56 object-contain rounded-lg transition-transform duration-500 hover:scale-105"
                />
                 <Link
                  href="/contact"
                  className="w-full md:w-3/4 bg-deep-blue text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-brand-orange hover:text-black transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Consult Now
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalSupport;
