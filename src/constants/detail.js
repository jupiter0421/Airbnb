import {
  faArrowUpFromBracket,
  faGridVertical,
  faStar,
  faDoorOpen,
  faBed,
  faWifi,
  faSnowflake,
  faTree,
  faMicrophone,
  faTemperature1,
  faTv,
  faFileText,
  faAlarmClock,
  faSprayCan,
  faKey,
  faTag,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faHeart as faHeartRegular,
  faCalendar as faCalendarRegular,
  faCircleCheck,
  faMessage,
  faMap,
} from "@fortawesome/free-regular-svg-icons";

export const place = [
  "Tokyo",
  "Osaka",
  "Kyoto",
  "Tokyo 23 wards",
  "Shinjuku",
  "Shibuya",
  "Nagoya",
  "Sumida-ku",
  "Sumida River",
];

export const stayType = [
  "Taitō-ku vacation rentals",
  "Taitō-ku monthly stays",
  "Family-friendly vacation rentals in Taitō-ku",
  "Hostel vacation rentals in Taitō-ku",
  "Family-friendly vacation rentals in Tokyo Prefecture",
  "Hostel vacation rentals in Tokyo Prefecture",
  "Hostel vacation rentals in Japan",
];

export const amenities = [
  {
    icon: faWifi,
    name: "Wifi",
  },
  {
    icon: faWifi,
    name: "Washer",
  },
  {
    icon: faSnowflake,
    name: "Air Conditioning",
  },
  {
    icon: faTree,
    name: "Backyard",
  },
  {
    icon: faWifi,
    name: "Hair dryer",
  },
  {
    icon: faWifi,
    name: "Refrigerator",
  },
  {
    icon: faMicrophone,
    name: "Microwave",
  },
  {
    icon: faWifi,
    name: "Carbon Monoxide alarm",
  },
];

export const guestFavoList = [
  {
    title: "Cleanliness",
    number: 4.9,
    icon: faSprayCan,
  },
  {
    title: "Accuracy",
    number: 4.9,
    icon: faCircleCheck,
  },
  {
    title: "Check-in",
    number: 4.9,
    icon: faKey,
  },
  {
    title: "Communication",
    number: 4.9,
    icon: faMessage,
  },
  {
    title: "Location",
    number: 4.8,
    icon: faMap,
  },
  {
    title: "Value",
    number: 4.9,
    icon: faTag,
  },
];

export const posts = [
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/7f637c0c-8e94-4ad0-b2ba-08b6cd9efaeb.jpg",
    name: "Kashish",
    profile: "10 years on Airbnb",
    date: "October 2025",
    text: "Guesthouse Toco is such a gem in the middle of Tokyo! It’s a beautiful old Japanese house with a cozy, community vibe, the wooden interiors, garden, and bar area make it feel nothing like the usual city stays. The staff are super friendly and welcoming, and it’s easy to meet other travelers here if you want to chat or hang out. Perfect for solo travelers or anyone looking for a warm, local-style Tokyo stay.",
  },
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/5540ae03-251e-4b5c-979a-58c3a56415b8.jpg",
    name: "Benjamin",
    profile: "5 years on Airbnb",
    date: "October 2025",
    text: (
      <>
        Really great Guesthouse.
        <br />
        Very clean, very nice host, the free drink everyday is a must, and it
        make it very easy to communicate with other travelers. <br />
        10min at foot of the yamanote line that is very very pratical to move in
        the center of Tokyo.
        <br />
        Merci beaucoup pour l’accueil !<br />
        Thanks a lot for the stay !
      </>
    ),
  },
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/10238f80-a70d-4afe-8b5e-e20f57e1a56b.jpg",
    name: "Carla",
    profile: "Oakland, California",
    date: "September 2025",
    text: "I loved my stay here and I will definitely come back! I stayed in one of the dorms and it was quiet and comfortable with AC. The staff are incredibly friendly and welcoming and I enjoyed chatting with them and the other guests. The bathroom, kitchen, and showers were all spotless. The ambience of staying in an 18th century guesthouse in the middle of Tokyo can’t be beat. 10/10 recommend.",
  },
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/719696e3-ffe6-4589-8cda-32e21aaff07f.jpg",
    name: "Dusan",
    profile: "4 months on Airbnb",
    date: "September 2025",
    text: (
      <>
        Nice looking place where its easy to make new friends. In the mornings
        its possible to eat breakfast for only 500yen and in the evenings you
        will have a free drink in the welcoming lounge. The rooms have a lot of
        space and the beds are very comfy. Thank you for the nice time I had at
        your place.
        <br />
        Would def recommend to everyone :{`))`}
      </>
    ),
  },
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/cec11202-d657-4224-8ba9-8684299bf69d.jpg",
    name: "Kate",
    profile: "11 years on Airbnb",
    date: "5 days ago",
    text: "Lovely authentic 2 night stay at Toco’s. As pretty as pictures shown. Cosy bar area to chill. Nice to meet people in the communal kitchen. You can hear other peoples movements especially on the wooden floors with suitcases. However most people respectful and ear plugs free of charge if needed. I had a very cosy nights sleep in a comfy warm bed. I will be returning.",
  },
  {
    imageSrc:
      "./assets/images/In_Safe_Residential_Coffee_&_Bed/7f637c0c-8e94-4ad0-b2ba-08b6cd9efaeb.jpg",
    name: "Arno",
    profile: "7 months on Airbnb",
    date: "2 weeks ago",
    text: "Very nice and calm place to stay at, especially if you’re a solo traveller. The hosts were very friendly and helpful, and would give recommendations for places to eat, etc.",
  },
];

export const navBarList = [
  {
    id: "photos",
    title: "Photos",
  },
  {
    id: "amenities",
    title: "Amenities",
  },
  {
    id: "reviews",
    title: "Reviews",
  },
  {
    id: "location",
    title: "Location",
  },
];
