declare global {
  interface Window {
    google: {
      maps: {
        places: {
          AutocompleteService: new () => {
            getPlacePredictions: (
              request: {
                input: string;
                types?: string[];
                componentRestrictions?: { country: string };
                sessionToken?: any;
              },
              callback: (predictions: any[] | null, status: string) => void
            ) => void;
          };
          AutocompleteSessionToken: new () => any;
          PlacesServiceStatus: {
            OK: string;
          };
        };
      };
    };
    initGoogleMaps: () => void;
  }
}

export {};