export interface ConstructorInfo {
  constructorId: string;
  url: string;
  name: string;
  nationality: string;
}

export interface ConstructorStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Constructor: ConstructorInfo;
}

export type TabParamList = {
  List: undefined;
  Saved: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: {
    item: ConstructorStanding;
    leaderPoints: number;
  };
};

export interface SavedTeam {
  item: ConstructorStanding;
  leaderPoints: number;
}