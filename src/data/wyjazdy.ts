export type Wyjazd = {
  data: string;
  godzina: string;
  rodzaj: string;
  miejscowosc: string;
  sily: string;
  opis: string;
  przyklad?: boolean;
};


export const FACEBOOK_URL = "https://www.facebook.com/ospskowronnog";

export const wyjazdy: Wyjazd[] = [
  {
    data: "2026-11-25",
    godzina: "10:53",
    rodzaj: "Poszukiwania",
    miejscowosc: "Pińczów",
    sily: "PSP Pińczów, OSP Brzeście, OSP Kopernia, OSP Marzęcin, OSP Skowronno Dolne",
    opis: "Poszukiwania osoby zaginionej - 3 ratowników",
    przyklad: false,
  },
  {
    data: "2026-11-10",
    godzina: "13:56",
    rodzaj: "Miejscowe Zagrożenie",
    miejscowosc: "Skowronno Górne",
    sily: "OSP Skowronno Górne",
    opis: "Osy - 5 Ratowników",
    przyklad: false,
  },
  {
    data: "2026-06-13",
    godzina: "20:48",
    rodzaj: "Miejscowe Zagrożenie",
    miejscowosc: "Skowronno Górne/Brzeście",
    sily: "OSP Skowronno Górne, JRG PSP Pińczów",
    opis: "Drzewa pochylone nad jezdnią - 6 Ratowników",
    przyklad: false,
  },
    {
    data: "2026-05-10",
    godzina: "15:48",
    rodzaj: "Pożar",
    miejscowosc: "Skowronno Górne/Sobowice",
    sily: "OSP Skowronno Górne, JRG PSP Pińczów, JRG Jędrzejów, OSP Sobowice, OSP Imielno",
    opis: "Pożar suchej Roślinności - 4 Ratowników",
    przyklad: false,
  },
  {
    data: "2026-05-02",
    godzina: "17:38",
    rodzaj: "Pożar",
    miejscowosc: "Szarbków",
    sily: "OSP Skowronno Górne, JRG PSP Pińczów, OSP Chruścice",
    opis: "Pożar ściólki leśnej - 5 Ratowników",
    przyklad: false,
  },
];
