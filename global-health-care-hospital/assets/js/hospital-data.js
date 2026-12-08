/**
 * GLOBAL HEALTH CARE HOSPITAL — CENTRALIZED HOSPITAL DATA
 * ========================================================
 * Edit this file to update verified hospital details, logo path,
 * public rating snapshots, additional departments, facilities,
 * doctors, or authentic photographs when supplied.
 *
 * ACCURACY RULE: Only verified facts are stored here. Unconfirmed
 * fields are explicitly flagged with `isPlaceholder: true`.
 */

window.HOSPITAL_DATA = {
  identity: {
    name: "Global Health Care Hospital",
    shortName: "Global Health Care",
    type: "General Hospital",
    tagline: "Accessible Healthcare & 24/7 Emergency Support in Tauru",
    established: "2019",
    registrationNumber: "553",
    registrationDate: "19 January 2019",
    listedUnder: "NIMA Haryana – Nuh Branch",
    operatingHours: "Open 24 Hours, 7 Days a Week",
    emergencyAvailability: "24/7 Emergency Services Available",
    // Replace logoPath with an authentic hospital logo file when available (e.g., "assets/images/logo.png")
    logoPath: null,
    logoIsPlaceholder: true,
    canonicalBaseUrl: "https://globalhealthcarehospital.netlify.app"
  },

  description: {
    paragraph1:
      "Global Health Care Hospital is a general healthcare facility located at Dharmkata, near Mewat Sohna–Bhiwadi Bypass Chowk, Nuh Road, Tauru, District Nuh, Haryana. Established in 2019, the hospital is committed to providing accessible healthcare services with 24/7 availability.",
    paragraph2:
      "The hospital offers round-the-clock emergency services, OPD consultations, general medicine, general surgery, basic pathology, pharmacy and ICU/observation facilities."
  },

  contact: {
    addressFull:
      "Dharmkata, Near Mewat Sohna–Bhiwadi Bypass Chowk, Nuh Road, Tauru, District Nuh, Haryana – 122105, India",
    addressShort:
      "Dharmkata, Near Mewat Sohna–Bhiwadi Bypass Chowk, Nuh Road, Tauru, Nuh, Haryana 122105",
    landmark: "Near Mewat Sohna–Bhiwadi Bypass Chowk, Nuh Road, Tauru",
    pinCode: "122105",
    primaryPhoneDisplay: "+91 96541 47911",
    primaryPhoneHref: "tel:+919654147911",
    secondaryPhoneDisplay: "+91 98134 39335",
    secondaryPhoneHref: "tel:+919813439335",
    whatsappDisplay: "+91 96541 47911",
    whatsappHref:
      "https://wa.me/919654147911?text=Hello%20Global%20Health%20Care%20Hospital%2C%20I%20need%20assistance.",
    email: "globalhealthcarehospital2017@gmail.com",
    emailHref: "mailto:globalhealthcarehospital2017@gmail.com",
    googleMapsUrl:
      "https://www.google.com/maps/place/Global+health+care+hospital,Tauru+Nuh/@28.204572,76.9545249,113m/data=!3m1!1e3!4m6!3m5!1s0x390d31c55c264a9f:0xadfef2dbcaa43a77!8m2!3d28.2045015!4d76.9545611",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=28.2045015,76.9545611&z=17&output=embed",
    coordinates: {
      lat: 28.2045015,
      lng: 76.9545611
    }
  },

  founder: {
    name: "Late Dr. Mohd Ashfaque",
    designation: "Founder and Owner — Global Health Care Hospital",
    tribute:
      "His contribution and vision laid the foundation of the hospital. His legacy remains an important part of the institution's identity.",
    // Replace photoPath when an authentic photograph is supplied
    photoPath: null,
    photoIsPlaceholder: true
  },

  publicRatings: [
    {
      platform: "Google",
      score: "3.9 / 5",
      countLabel: "783+ reviews",
      note: "Publicly listed Google profile rating snapshot"
    },
    {
      platform: "Justdial",
      score: "3.8 / 5",
      countLabel: "21 ratings",
      note: "Publicly listed Justdial profile rating snapshot"
    }
  ],

  departments: [
    {
      id: "emergency-services",
      name: "Emergency Services",
      icon: "siren",
      badge: "24/7 Available",
      summary:
        "Round-the-clock emergency reception and immediate patient stabilization support available 24 hours a day, 7 days a week.",
      isEmergency: true
    },
    {
      id: "opd",
      name: "OPD (Outpatient Department)",
      icon: "stethoscope",
      badge: "Outpatient Care",
      summary:
        "Walk-in outpatient consultations for routine medical check-ups, primary health concerns, and follow-up care."
    },
    {
      id: "general-medicine",
      name: "General Medicine",
      icon: "heartPulse",
      badge: "Primary & Acute Care",
      summary:
        "Medical evaluation and treatment for common illnesses, fevers, infections, and day-to-day general healthcare needs."
    },
    {
      id: "general-surgery",
      name: "General Surgery",
      icon: "activity",
      badge: "Surgical Care",
      summary:
        "General surgical assessment, minor procedures, wound care, and surgical support as available at the facility."
    },
    {
      id: "basic-pathology",
      name: "Basic Pathology",
      icon: "microscope",
      badge: "Lab Testing",
      summary:
        "Essential diagnostic laboratory testing to assist clinical evaluation and timely treatment decisions."
    },
    {
      id: "pharmacy",
      name: "Pharmacy",
      icon: "pill",
      badge: "On-Site Medicines",
      summary:
        "On-premises pharmacy support providing convenient access to prescribed medicines for emergency and OPD patients."
    },
    {
      id: "icu-observation",
      name: "ICU / Observation",
      icon: "bedDouble",
      badge: "Monitored Care",
      summary:
        "Dedicated ICU and patient observation beds for closer clinical monitoring and post-emergency stabilization."
    }
  ],

  facilities: [
    {
      id: "emergency-triage",
      name: "24/7 Emergency & Triage Desk",
      status: "Confirmed Facility",
      isPlaceholder: false,
      icon: "siren",
      description:
        "Continuous round-the-clock entry and initial medical attention for urgent cases arriving at any hour."
    },
    {
      id: "icu-observation-unit",
      name: "ICU / Observation Area",
      status: "Confirmed Facility",
      isPlaceholder: false,
      icon: "bedDouble",
      description:
        "Dedicated observation and intensive monitoring space for patients requiring continuous supervision."
    },
    {
      id: "pathology-lab",
      name: "Basic Pathology Unit",
      status: "Confirmed Facility",
      isPlaceholder: false,
      icon: "microscope",
      description:
        "On-site basic pathology lab supporting routine blood and diagnostic investigations."
    },
    {
      id: "inhouse-pharmacy",
      name: "In-House Pharmacy",
      status: "Confirmed Facility",
      isPlaceholder: false,
      icon: "pill",
      description:
        "Hospital pharmacy ensuring timely access to essential medications for visitors and admitted patients."
    },
    {
      id: "patient-wards-placeholder",
      name: "Inpatient Wards & Bed Capacity",
      status: "Placeholder — Details Pending",
      isPlaceholder: true,
      icon: "building2",
      description:
        "Editable placeholder: Specific ward categories, bed counts, and room amenities will be added once verified hospital records are supplied."
    },
    {
      id: "support-amenities-placeholder",
      name: "Additional Diagnostic & Support Facilities",
      status: "Placeholder — Details Pending",
      isPlaceholder: true,
      icon: "clipboardCheck",
      description:
        "Editable placeholder: Additional verified diagnostic equipment, ambulance details, parking, and accessibility notes will be updated here."
    }
  ],

  galleryItems: [
    {
      id: "hospital-exterior",
      category: "Hospital Exterior",
      title: "Hospital Exterior & Main Entrance",
      caption:
        "Placeholder for authentic exterior photograph of Global Health Care Hospital at Dharmkata, Nuh Road, Tauru.",
      imagePath: null,
      isPlaceholder: true
    },
    {
      id: "reception",
      category: "Reception",
      title: "Reception & Emergency Registration Desk",
      caption:
        "Placeholder for authentic photograph of the hospital reception and patient helpdesk area.",
      imagePath: null,
      isPlaceholder: true
    },
    {
      id: "medical-facilities",
      category: "Medical Facilities",
      title: "Medical Facilities, Pathology & Pharmacy",
      caption:
        "Placeholder for authentic photographs of medical facilities, basic pathology unit, and pharmacy.",
      imagePath: null,
      isPlaceholder: true
    },
    {
      id: "patient-care-areas",
      category: "Patient Care Areas",
      title: "ICU / Observation & Patient Care Areas",
      caption:
        "Placeholder for authentic photographs of the ICU/observation unit and patient care rooms.",
      imagePath: null,
      isPlaceholder: true
    },
    {
      id: "doctors-and-staff",
      category: "Doctors & Staff",
      title: "Doctors, Nursing & Care Team",
      caption:
        "Placeholder for authentic photographs of verified doctors, nursing staff, and support team members.",
      imagePath: null,
      isPlaceholder: true
    }
  ],

  navigation: [
    { label: "Home", href: "index.html", key: "home" },
    { label: "About Us", href: "about.html", key: "about" },
    { label: "Departments", href: "departments.html", key: "departments" },
    { label: "Facilities", href: "facilities.html", key: "facilities" },
    { label: "Emergency", href: "emergency.html", key: "emergency" },
    { label: "Gallery", href: "gallery.html", key: "gallery" },
    { label: "Contact Us", href: "contact.html", key: "contact" }
  ]
};
