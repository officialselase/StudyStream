import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const LocalSupport = () => {
  const supportLocations = [
    {
      name: "Korle-Bu Teaching Hospital",
      address: "Korle-Bu, Accra",
      phone: "+233 30 2665401",
      hours: "24/7 Emergency, Mon-Fri 8AM-5PM Outpatient",
      services: ["Oncology Department", "Chemotherapy", "Radiation Therapy", "Surgery"]
    },
    {
      name: "Komfo Anokye Teaching Hospital",
      address: "Bantama, Kumasi",
      phone: "+233 32 2022308",
      hours: "24/7 Emergency, Mon-Fri 8AM-5PM Outpatient",
      services: ["Cancer Treatment Center", "Chemotherapy", "Surgery", "Palliative Care"]
    },
    {
      name: "37 Military Hospital",
      address: "37 Station, Accra",
      phone: "+233 30 2776111",
      hours: "Mon-Fri 8AM-5PM",
      services: ["Oncology Services", "Chemotherapy", "Diagnostic Imaging"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <MapPin className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Local <span className="text-primary-500">Support Locations</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Find cancer treatment centers, support groups, and healthcare facilities near you in Ghana. Get the local support you need on your cancer journey.
            </p>
          </div>
        </div>
      </section>

      {/* Support Locations */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Cancer Treatment Centers</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Major hospitals and treatment centers across Ghana providing cancer care and support services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {supportLocations.map((location, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{location.name}</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-primary-500 mr-3 mt-0.5" />
                    <span className="text-slate-600">{location.address}</span>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-primary-500 mr-3 mt-0.5" />
                    <a href={`tel:${location.phone}`} className="text-slate-600 hover:text-primary-600 transition-colors">
                      {location.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 text-primary-500 mr-3 mt-0.5" />
                    <span className="text-slate-600">{location.hours}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-2">Services Available:</h4>
                  <div className="flex flex-wrap gap-2">
                    {location.services.map((service, serviceIndex) => (
                      <span
                        key={serviceIndex}
                        className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center">
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Emergency Contacts</h2>
            <p className="text-xl text-slate-600">
              Important numbers to have on hand for cancer-related emergencies and support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-red-800 mb-2">Emergency Services</h3>
              <p className="text-red-700 mb-2">For life-threatening emergencies:</p>
              <a href="tel:999" className="text-2xl font-bold text-red-600 hover:text-red-700">999</a>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Cancer Helpline</h3>
              <p className="text-blue-700 mb-2">24/7 cancer support and information:</p>
              <a href="tel:+233-XXX-XXXX" className="text-xl font-bold text-blue-600 hover:text-blue-700">+233-XXX-XXXX</a>
            </div>

            <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Mental Health Support</h3>
              <p className="text-green-700 mb-2">Crisis counseling and support:</p>
              <a href="tel:+233-XXX-XXXX" className="text-xl font-bold text-green-600 hover:text-green-700">+233-XXX-XXXX</a>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-2">Patient Navigation</h3>
              <p className="text-purple-700 mb-2">Help navigating healthcare system:</p>
              <a href="tel:+233-XXX-XXXX" className="text-xl font-bold text-purple-600 hover:text-purple-700">+233-XXX-XXXX</a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Need Help Finding Local Support?
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            Our patient navigators can help you find the right local resources and support services for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+233-XXX-XXXX"
              className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Patient Navigator
            </a>
            <a
              href="/contact"
              className="px-8 py-4 bg-primary-600 text-white border-2 border-white rounded-xl font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center justify-center"
            >
              Contact Us Online
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocalSupport;