export interface OrganisationUnit {
    parent: OrganisationUnit | null;
    children: OrganisationUnit[];
    path: string;
    hierarchyLevel: number | null;
    openingDate: Date;
    closedDate: Date | null;
    comment: string | null;
    url: string | null;
    contactPerson: string | null;
    address: string | null;
    email: string | null;
    phoneNumber: string | null;
    groups: OrganisationUnitGroup[];
    dataSets: DataSet[];
    programs: Program[];
    users: User[];
    categoryOptions: CategoryOption[];
    geometry: any; // Geometry type not available in TypeScript
    image: FileResource | null;
}

export interface OrganisationUnitGroup {

}

export interface OrganisationUnitGroupSet {

}

export interface OrganisationUnitLevel {
    name?: string;
    level?: number;
    offlineLevels?: number;
}

export interface Coordinate {
    longitude: number;
    latitude: number;
  }
  
export interface Geometry {
    type: "Point";
    coordinates: Coordinate;
}