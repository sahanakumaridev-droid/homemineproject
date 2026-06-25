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
          PlacesService: new (attrContainer: HTMLElement | any) => {
            getDetails: (
              request: {
                placeId: string;
                fields?: string[];
                sessionToken?: any;
              },
              callback: (result: any | null, status: string) => void
            ) => void;
          };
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