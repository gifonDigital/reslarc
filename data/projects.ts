export interface Project {
  id: number
  title: string
  client?: string
  date?: string
  location?: string
}

export const projects: Project[] = [
  {
    id: 1,
    title:
      "Environmental Baseline Surveys of the Bitumen Project of Nigeria for the Bitumen Project Implementation Committee (BPIC).",
    client: "Federal Ministry of Solid Minerals Development",
    date: "2001-2003",
    location: "Lagos State, Ogun State, Ondo State and Edo State",
  },
  {
    id: 2,
    title:
      "Geophysical Surveys of the Bitumen Project of Nigeria for the Bitumen Project Implementation Committee (BPIC).",
    client: "Federal Ministry of Solid Minerals Development",
    date: "2001-2003",
    location: "Lagos State, Ogun State, Ondo State and Edo State",
  },
  {
    id: 3,
    title:
      "Geotechnical Investigation of the Bitumen Project of Nigeria for the Bitumen Project Implementation Committee (BPIC).",
    client: "Federal Ministry of Solid Minerals Development",
    date: "2001-2003",
    location: "Lagos State, Ogun State, Ondo State and Edo State",
  },
  {
    id: 4,
    title:
      "Socio-Economic and Human Landscape Surveys of the Bitumen Project of Nigeria for the Bitumen Project Implementation Committee (BPIC).",
    client: "Federal Ministry of Solid Minerals Development",
    date: "2001-2003",
    location: "Lagos State, Ogun State, Ondo State and Edo State",
  },
  {
    id: 5,
    title:
      "Baseline Survey and Mapping of the Border Communities (Nigeria-Republic of Cameroun Border).",
    client:
      "Federal Government of Nigeria: Office of the Secretary to the Government of the Federation (SGF)",
    date: "2014",
  },
  {
    id: 6,
    title:
      "Baseline Survey and Mapping of the Border Communities (Nigeria-Republic of Benin Border).",
    client:
      "Federal Government of Nigeria: Office of the Secretary to the Government of the Federation (SGF)",
    date: "2014",
  },
  {
    id: 7,
    title:
      "Training on the Application of Global Positioning Systems (GPS) for the World Bank supported West Africa Agricultural Productivity Programme (WAAPP) Nationwide.",
    client: "World Bank / WAAPP",
    date: "September-October 2014",
    location: "Nationwide",
  },
  {
    id: 8,
    title:
      "Technical Schema and setting up of the Centre for Advanced Spatial Technologies & Mapping (CAST-MP), Asokoro District with world class Geospatial Technologies Real Time geospatial Data and satellite imagery receiving capabilities & International Video Training and Conferencing.",
    date: "2011-2012",
    location: "Asokoro District",
  },
  {
    id: 9,
    title:
      "Environmental Baseline Study and Social Management Plan for Sub-project Activities in the Institute of Agricultural Research & Training (IAR&T) Ibadan of the intervention areas of Oyo State.",
    client: "Federal Ministry of Agriculture / World Bank (WAAPP)",
    date: "July 2014",
    location: "Oyo State",
  },
  {
    id: 10,
    title:
      "Environmental Baseline Study and Social Management Plan for Sub-project Activities in the Institute of Agricultural Research & Training (IAR&T) Ibadan (S&EMP) of the intervention areas of Oyo State.",
    client: "Federal Ministry of Agriculture / World Bank (WAAPP)",
    date: "July 2014",
    location: "Oyo State",
  },
  {
    id: 11,
    title:
      "Environmental Impact Assessment (EIA) for the Rehabilitation of Lagos-Kano and Port Harcourt-Jos Rail Lines & Extensions of Apapa-TinCan Island and Port Harcourt-Onne.",
    client: "Infrastructure Concession and Regulatory Commission (ICRC)",
    date: "2012-2013",
    location: "Lagos, Kano, Port Harcourt, Jos",
  },
  {
    id: 12,
    title:
      "Environmental Impact Assessment (EIA) of the Port Harcourt International Airport.",
    client: "Federal Airports Authority of Nigeria (FAAN)",
    date: "2009",
    location: "Port Harcourt",
  },
  {
    id: 13,
    title:
      "Joint Environmental Baseline Survey of the Benue Trough (JEBS). A joint venture between CHEVRON, SHELL and ELF in the prospecting for Oil in Northern Nigeria.",
    client: "CHEVRON / SHELL / ELF",
    date: "1996-2000",
    location:
      "Bauchi, Gombe, Adamawa, Taraba, Yobe, Jigawa and Plateau States (39,000+ sq km)",
  },
  {
    id: 14,
    title:
      "Borehole Drilling for SNEPCO at Alkaleri LGA of Bauchi State for Exploration and Production.",
    client: "SNEPCO",
    date: "1996-1999",
    location: "Alkaleri LGA, Bauchi State",
  },
  {
    id: 15,
    title:
      "Environmental Impact Assessment (EIA) of the NASARA 1 Exploratory Drilling Well for SNEPCO in Alkaleri Local Government Area of Bauchi State.",
    client: "SNEPCO",
    date: "1997-1998",
    location: "Alkaleri LGA, Bauchi State",
  },
  {
    id: 16,
    title:
      "Joint Environmental Baseline Survey of the Benue Trough (JEBS). A joint venture between Chevron, SNEPCO and Elf in the prospecting for Oil in Northern Nigeria.",
    client: "Chevron / SNEPCO / Elf",
    date: "1996-2000",
    location:
      "Bauchi, Gombe, Adamawa, Taraba, Yobe, Jigawa and Plateau States (39,000+ sq km)",
  },
  {
    id: 17,
    title:
      "Joint Environmental Baseline Survey of the Benue Trough (JEBS). A joint venture between Chevron, SNEPCO and Elf in the prospecting for Oil in Northern Nigeria.",
    client: "Chevron / SNEPCO / Elf",
    date: "1996-2000",
    location:
      "Bauchi, Gombe, Adamawa, Taraba, Yobe, Jigawa and Plateau States (39,000+ sq km)",
  },
  {
    id: 18,
    title:
      "Environmental Impact Assessment (EIA) of KOLMANI 1 Exploratory Oil Well Site.",
    client: "SNEPCO",
    date: "1997-1999",
    location: "Futuk, Bauchi State",
  },
  {
    id: 19,
    title:
      "Test and Complete Borehole Drilling at the Futuk Exploratory Well Site.",
    date: "1997-1998",
    location: "Futuk, Bauchi State",
  },
  {
    id: 20,
    title:
      "Generation of Maps and Geographic Information Systems (GIS), for the Joint Environmental Baseline Survey areas in partnership with CHEVRON overseas, San Ramon.",
    client: "CHEVRON Overseas",
    date: "1996-2000",
    location: "San Ramon, CA USA",
  },
  {
    id: 21,
    title:
      "Environmental Resistivity Survey and Resistivity Index Mapping (ESI).",
    date: "1996-2000",
  },
  {
    id: 22,
    title: "Feasibility Study for Industrial Development in Nigeria.",
    client:
      "United Nations Development Programme (UNDP) / Federal Ministry of Industry",
    date: "1997-1998",
    location: "Abuja",
  },
  {
    id: 23,
    title:
      "Geophysical Survey and Resistivity Sounding of the Abuja Technology Village (ATV).",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2008",
    location: "Abuja",
  },
  {
    id: 24,
    title:
      "Geotechnical Investigation and Core Drilling of the Abuja Technology Village (ATV).",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2008",
    location: "Abuja",
  },
  {
    id: 25,
    title:
      "Environmental Impact Assessment (EIA) of the Abuja Technology Village (ATV).",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2008",
    location: "Abuja",
  },
  {
    id: 26,
    title:
      "Geophysical Survey and Resistivity Sounding of Kusaki/Yanga Satellite Town.",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2008",
    location: "Kusaki/Yanga, FCT",
  },
  {
    id: 27,
    title: "Geotechnical Investigation of Kusaki/Yanga Satellite Town.",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2008",
    location: "Kusaki/Yanga, FCT",
  },
  {
    id: 28,
    title:
      "Final Engineering Design of Roads and the Production of Tender Documents for Dakwo District in Phase 3 of the FCC.",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2013",
    location: "Dakwo District, FCT",
  },
  {
    id: 29,
    title:
      "Final Engineering Design of Electricity Distribution and Telecommunication (Ducts) Network and the Production of Tender Documents for Okanje District in Phase 3 of the FCC.",
    client: "Federal Capital Development Authority (FCDA)",
    date: "2007-2013",
    location: "Okanje District, FCT",
  },
  {
    id: 30,
    title:
      "Human Capacity Building of 73 staff (Batch A) of the Ministry's Head Quarters.",
    client: "Federal Ministry of Petroleum Resources",
    date: "2012",
    location: "Abuja",
  },
  {
    id: 31,
    title:
      "Human Capacity Building of 65 (Batch B) staff of the Ministry's Head Quarters.",
    client: "Federal Ministry of Petroleum Resources",
    date: "2012",
    location: "Abuja",
  },
  {
    id: 32,
    title:
      "Country Logistics and Support Provider for the Aerial Mapping of FCT in conjunction with Swedesurvey AB.",
    client: "Federal Capital Development Authority (FCDA) / Swedesurvey AB",
    date: "2003-2009",
    location: "FCT",
  },
  {
    id: 33,
    title:
      "Consultants on Solid Waste and Environmental Matters with the responsibility for privatization of solid waste collection and management in Kaduna Capital.",
    client: "Kaduna State Government",
    date: "1995-1998",
    location: "Kaduna",
  },
  {
    id: 34,
    title:
      "Consultants on Land Matters with the responsibility for reorganizing the Land Administration System of the Bureau for Lands, Survey and Town Planning for efficient service delivery and proper revenue (Ground Rent Collection).",
    client: "Kaduna State Government",
    date: "1995-1998",
    location: "Kaduna",
  },
  {
    id: 35,
    title:
      "Geotechnical Investigation of the land area of the African University of Science and Technology (AUST).",
    client: "Nelson Mandela Institution, Washington DC / FCDA",
    date: "2007-2008",
    location: "FCT, Abuja",
  },
  {
    id: 36,
    title:
      "Environmental Impact Assessment (EIA) of the land area of the African University of Science and Technology (AUST).",
    client: "Nelson Mandela Institution, Washington DC / FCDA",
    date: "2007-2008",
    location: "FCT, Abuja",
  },
  {
    id: 37,
    title:
      "Water Course Survey of the land area of the African University of Science and Technology (AUST).",
    client: "Nelson Mandela Institution, Washington DC / FCDA",
    date: "2007-2008",
    location: "FCT, Abuja",
  },
  {
    id: 38,
    title:
      "Geophysical Survey of the land area of the African University of Science and Technology (AUST).",
    client: "Nelson Mandela Institution, Washington DC / FCDA",
    location: "FCT, Abuja",
  },
  {
    id: 39,
    title:
      "Water Borehole Drilling at the permanent site of the African University of Science and Technology (AUST).",
    client: "Nelson Mandela Institution, Washington DC / FCDA",
    location: "FCT, Abuja",
  },
  {
    id: 40,
    title:
      "Geophysical and Resistivity Surveys of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 41,
    title:
      "Environmental Impact Assessment (EIA) of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 42,
    title:
      "Geotechnical Investigation of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 43,
    title:
      "Resettlement Action Plan (RAP) of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 44,
    title:
      "Environmental Management Plan (EMP) of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 45,
    title:
      "Water Course Surveys of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 46,
    title:
      "Socio Economics and Human Landscape survey of the River Park Housing Site (741 hectares).",
    client: "Houses for Africa (HFA) / Jonah Capital (South Africa)",
    date: "2008-2011",
    location: "Abuja International Airport Expressway, Lugbe",
  },
  {
    id: 47,
    title:
      "Environmental Impact Assessment (EIA) study of the Consolidated Oil Bella Field (Offshore) OPL 113 and its onshore coastal environments.",
    client: "Consolidated Oil, Lagos",
    date: "1992-1993",
    location: "Offshore OPL 113",
  },
  {
    id: 48,
    title:
      "Environmental Impact Assessment (EIA) study of the Nigeria National Petroleum Corporation (NNPC) Pipeline and Depots Project Phase III-Contract II, Enugu-Makurdi-Yola.",
    client: "NNPC Engineering and Technical Department, Lagos",
    date: "1992-1993",
    location: "Enugu, Makurdi, Yola",
  },
  {
    id: 49,
    title:
      "Production of the Clean Nigeria Associates (CNA) Oil Spill Contingency Manual for ALBA Nigeria Limited and Lagos Representative of the Oil Producers Trade Sector (OPTS) Clean Nigeria Associates Oil Spill Response Group.",
    client: "ANGLO American UK / Alba Nigeria, Lagos",
    date: "1991-1993",
    location: "Lagos",
  },
  {
    id: 50,
    title:
      "Environmental Impact Assessment (EIA) of OML 11 and 13 Universal Gas Co. Limited NGL and LPG Extraction and Recovery of Associated Gas. A presentation to the Department of Petroleum Resources (DPR).",
    client: "Timliz Oil and Gas Company Limited, Lagos",
    date: "1993-1994",
  },
  {
    id: 51,
    title:
      "Environmental Impact Assessment (EIA) of OPL 98/OML Universal Gas Co. Limited NGL and LPG Extraction and Recovery of Associated Gas. A presentation to the Department of Petroleum Resources (DPR).",
    client: "Timliz Oil and Gas Company Limited, Lagos",
    date: "1993-1994",
  },
  {
    id: 52,
    title:
      "Plateau State Solid Waste and Commercialization Master Plan programme.",
    client: "Jos Urban Metropolitan Development Board, Jos",
    date: "1995",
    location: "Jos, Plateau State",
  },
  {
    id: 53,
    title:
      "Feasibility Study for the development of a Pilot Plant for Food Processing at Federal Institute of Industrial Research Oshodi (FIIRO).",
    client:
      "UNDP / Federal Ministry of Industry / Federal Ministry of Science and Technology, Abuja",
    date: "1996-1997",
    location: "Oshodi",
  },
  {
    id: 54,
    title: "Environmental Evaluation Study (EES) of Group 3 (Delta Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 55,
    title:
      "Environmental Evaluation Study (EES) of Group 3 (Delta South Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 56,
    title: "Environmental Evaluation Study (EES) of Group 3 (Tapa Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 57,
    title: "Environmental Evaluation Study (EES) of Group 1 (Parabe Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 58,
    title: "Environmental Evaluation Study (EES) of Group 1 (Mina Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 59,
    title: "Environmental Evaluation Study (EES) of Group 1 (Malu Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 60,
    title: "Environmental Evaluation Study (EES) of Group 1 (Isan Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 61,
    title: "Environmental Evaluation Study (EES) of Group 1 (West Isan Field).",
    client: "Chevron Nigeria Limited",
    date: "1998-1999",
    location: "Delta State",
  },
  {
    id: 62,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Kano State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Kano State",
  },
  {
    id: 63,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Katsina State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Katsina State",
  },
  {
    id: 64,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Kaduna State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Kaduna State",
  },
  {
    id: 65,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Yobe State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Yobe State",
  },
  {
    id: 66,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Sokoto State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Sokoto State",
  },
  {
    id: 67,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Kwara State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Kwara State",
  },
  {
    id: 68,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Oyo State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Oyo State",
  },
  {
    id: 69,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Niger State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Niger State",
  },
  {
    id: 70,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Imo State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Imo State",
  },
  {
    id: 71,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Plateau State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Plateau State",
  },
  {
    id: 72,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in FCT.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "FCT",
  },
  {
    id: 73,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Taraba State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Taraba State",
  },
  {
    id: 74,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Adamawa State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Adamawa State",
  },
  {
    id: 75,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Borno State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Borno State",
  },
  {
    id: 76,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Bauchi State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Bauchi State",
  },
  {
    id: 77,
    title:
      "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems in Gombe State.",
    client: "Federal Ministry of Environment (World Bank Assisted)",
    date: "2004",
    location: "Gombe State",
  },
  {
    id: 78,
    title:
      "Water Supply and Sanitation Sector Reform Programme. Programme Management Unit: Production and Delivery of Hydrological Maps of Komadugu-Yobe and Cross River Basins of Nigeria.",
    client: "European Economic Mission",
    date: "2009",
    location: "Komadugu-Yobe and Cross River Basins",
  },
  {
    id: 79,
    title:
      "3rd National Fadama Development Project. Train the Trainer Workshop.",
    client: "Federal Ministry of Agriculture",
    date: "2012",
  },
  {
    id: 80,
    title:
      "Environmental Impact Assessment (EIA) of the Lagos-Kano Railway Line.",
    client:
      "Infrastructure Concession Regulatory Commission (ICRC) (World Bank Assisted)",
    date: "2013",
    location: "Lagos to Kano",
  },
  {
    id: 81,
    title:
      "Environmental Impact Assessment (EIA) Of the NNPC Phase 3 Pipelines and Depots Project (Enugu-Otukpo-Makurdi-Katsina Ala-Yola).",
    client: "NNPC",
    location: "Enugu, Otukpo, Makurdi, Katsina Ala, Yola",
  },
]
