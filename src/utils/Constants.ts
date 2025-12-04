// utils/theme.ts or constants/styles.ts

// export const API_GRAPHQL_ENDPOINT = 'http://192.168.207.188:3000/graphql';
// export const Backend_Main = 'http://192.168.207.188:3000';
// export const BACKEND_API_URL = 'http://192.168.207.188:3000/auth/userCreation';
// export const PRESIGNED_URL_BACKEND_ENDPOINT = 'http://192.168.207.188:3000/generate-s3-presigned-url';



// export const API_GRAPHQL_ENDPOINT = 'http://13.203.9.122:3000/graphql';
// export const Backend_Main = 'http://13.203.9.122:3000';
// export const BACKEND_API_URL = 'http://13.203.9.122:3000/auth/userCreation';
//  export const PRESIGNED_URL_BACKEND_ENDPOINT = 'http://13.203.9.122:3000/generate-s3-presigned-url';


//  export const WEB_CLIENT_ID = '248628718653-g37462gv6b5n2ks3unindsqgh8r7cpaq.apps.googleusercontent.com';

//  export const RAZORPAY_KEY_ID = '';




export const VEHICLES = [
    { id: 'V001', number: 'MH12 A 4567', name: 'Tata Ace (Small)' },
    { id: 'V002', number: 'MH14 B 8901', name: 'Ashok Leyland (Medium)' },
    { id: 'V003', number: 'MH02 C 2345', name: 'Eicher Pro (Large)' },
    { id: 'V004', number: 'MH11 D 6789', name: 'Mahindra Loadking' },
];

export const USERS = [
    { 
        id: 1, 
        email: "admin@app.com",
        mobile: "9975558296", // Added mobile number
        password: "Password", 
        role: "admin", 
        name: "Admin User" 
    },
    { 
        id: 2, 
        email: "driver@app.com",
        mobile: "8888877777", // Added mobile number
        password: "Password", 
        role: "driver", 
        name: "Driver Sam" 
    },
    { 
        id: 3, 
        email: "security@app.com",
        mobile: "7777766666", // Added mobile number
        password: "Password", 
        role: "security", 
        name: "Security Officer Jane" 
    },
];






export const AppColors = {
  // --- Primary Brand & Neutral Shades (Earthy/Soft) ---
  PRIMARY_COLOR: "#a65e36",        // Deep earthy brown/terracotta (Main brand color)
  ACCENT_COLOR: "#f9f4ea",         // Very light beige/off-white (Used for soft backgrounds/highlights)
  CARD_BG_COLOR: "#ffffff",        // Pure white background for cards/modals

  // --- Gradient & Secondary Accents ---
  GRADIENT_END_COLOR: "#DBC9A6",    // Light tan/muted gold (Used as a secondary accent or gradient stop)
  LABEL_ACCENT_COLOR: "#C8A275",    // Medium warm tan (Ideal for labels, borders, or secondary text)

  // --- Action/State Colors (Standard UI) ---
  EDIT_ACCENT_COLOR: "#3b82f6",     // Standard vibrant blue (Used for edit/primary action buttons)
  DELETE_ACCENT_COLOR: "#bb2525",   // Deep red/maroon (Used for destructive actions like delete)

  
} as const;

// Optional: You can still export individual constants from the object if preferred:
export const {
    PRIMARY_COLOR,
    ACCENT_COLOR,
    CARD_BG_COLOR,
    GRADIENT_END_COLOR,
    LABEL_ACCENT_COLOR,
    EDIT_ACCENT_COLOR,
    DELETE_ACCENT_COLOR,
} = AppColors;

export enum Fonts {
    
    SubCormorantGaramondBold = 'CormorantGaramond-Bold',
    SubCormorantGaramondLight = 'CormorantGaramond-Light',
    SubCormorantGaramondRegular = 'CormorantGaramond-Regular',

    SubEBGaramondBold = 'EBGaramond-Bold',
    SubEBGaramondExtraBold = 'EBGaramond-ExtraBold',
    SubEBGaramondRegular = 'EBGaramond-Regular',
    
    RegularGeorgia = 'georgia',
    RegularGeorgiaBold = 'georgiab', 

    HeadingPlayfair = 'PlayfairDisplay-Bold',
}

// Define the interface for the incoming podcast object.
export interface Podcast {
  id: string;
  audio_uri: string;
  title: string;
  artist: {
    name: string;
  };
  artwork: string;
}

// Define the interface for the converted podcast object.
export interface ConvertedPodcast {
  id: string;
  url: string;
  title: string;
  artist: string;
  artwork: string;
}

// The convertPodcast function
export const convertPodcast = (podcast: Podcast): ConvertedPodcast => {
  return {
    id: podcast.id,
    url: podcast.audio_uri,
    title: podcast.title,
    artist: podcast.artist.name,
    artwork: podcast.artwork,
  };
};

// Default export of image assets
export default {
  logoImage: require('./../assets/images/loginpage.png'),
  Editicon: require('./../assets/images/Editicon.png'),
  back_arrow: require('./../assets/images/back_arrow.png'),
  successIc: require('./../assets/images/succ.png'),
} as const;
