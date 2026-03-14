import type { UserGroupAccess, UserAccess } from './auth.js';

export interface Access {
  read?: boolean;
  data?: AccessData;
  update?: boolean;
  externalize?: boolean;
  write?: boolean;
  delete?: boolean;
  manage?: boolean;
}

export interface AccessData {
  write?: boolean;
  read?: boolean;
} 

export interface Translation {
    locale?: string;
    property?: string;
    value?: string;
}

interface SharingAccess {
    displayName: string;
    access: string;
    uid: string;
}

interface UserAccessId {
    [userId: number]: SharingAccess;
}
  
interface UserGroupAccessId {
    [userGroupId: number]: SharingAccess;
}

export interface Sharing {
    owner?: string;
    external?: boolean;
    users?: UserAccessId;
    userGroups?: UserGroupAccessId;
    public?: string;
}

export interface AttributeValue {
    attribute?: Attribute;
    value?: string;
}

export interface Attribute {
    indicatorAttribute?: boolean;
    indicatorGroupAttribute?: boolean;
    mapAttribute?: boolean;
    userGroupAttribute?: boolean;
    dataElementAttribute?: boolean;
    lastUpdated?: Date;
    constantAttribute?: boolean;
    translations?: Translation[];
    valueType?: ValueType;
    categoryOptionAttribute?: boolean;
    optionSetAttribute?: boolean;
    eventChartAttribute?: boolean;
    uid?: string;
    href?: string;
    displayDescription?: string;
    lastUpdatedBy?: User;
    sqlViewAttribute?: boolean;
    visualizationAttribute?: boolean;
    created?: Date;
    legendSetAttribute?: boolean;
    attributeValues?: AttributeValue[];
    sharing?: Sharing;
    displayFormName?: string;
    organisationUnitAttribute?: boolean;
    trackedEntityAttributeAttribute?: boolean;
    dataSetAttribute?: boolean;
    documentAttribute?: boolean;
    unique?: boolean;
    sortOrder?: number;
    name?: string;
    validationRuleGroupAttribute?: boolean;
    objectTypes?: string[];
    shortName?: string;
    sectionAttribute?: boolean;
    dataElementGroupAttribute?: boolean;
    favorite?: boolean;
    favorites?: string[];
    trackedEntityTypeAttribute?: boolean;
    access?: Access;
    code?: string;
    userAttribute?: boolean;
    displayName?: string;
    description?: string;
    mandatory?: boolean;
    categoryOptionGroupAttribute?: boolean;
    displayShortName?: string;
    eventReportAttribute?: boolean;
    programStageAttribute?: boolean;
    programAttribute?: boolean;
    optionSet?: OptionSet;
    categoryAttribute?: boolean;
    categoryOptionComboAttribute?: boolean;
    formName?: string;
    categoryOptionGroupSetAttribute?: boolean;
    programIndicatorAttribute?: boolean;
    validationRuleAttribute?: boolean;
    organisationUnitGroupAttribute?: boolean;
    dataElementGroupSetAttribute?: boolean;
    relationshipTypeAttribute?: boolean;
}

export interface IdentifiableObject {
    /**
     * @returns internal unique ID of the object as used in the database
     */
    id: number;
    /**
     * @returns external unique ID of the object as used in the RESTful API
     */
    uid: string;
	code: string;
	name: string;
	displayName: string;
	created: Date;
	lastUpdated: Date;
	lastUpdatedBy: UserInfo | null;
	attributeValues: AttributeValue[];
	translations: Translation[];
	favorites: string[];
	isFavorite: boolean;
    href: string;
  
	// Sharing
	createdBy: UserInfo | null;
  
	externalAccess: boolean;
	userGroupAccesses: UserGroupAccess[];
	userAccesses: UserAccess[];
	access: Access;
}

export type ValueType =
    | 'TEXT'
    | 'LONG_TEXT'
    | 'MULTI_TEXT'
    | 'LETTER'
    | 'PHONE_NUMBER'
    | 'EMAIL'
    | 'BOOLEAN'
    | 'TRUE_ONLY'
    | 'DATE'
    | 'DATETIME'
    | 'TIME'
    | 'NUMBER'
    | 'UNIT_INTERVAL'
    | 'PERCENTAGE'
    | 'INTEGER'
    | 'INTEGER_POSITIVE'
    | 'INTEGER_NEGATIVE'
    | 'INTEGER_ZERO_OR_POSITIVE'
    | 'TRACKER_ASSOCIATE'
    | 'USERNAME'
    | 'COORDINATE'
    | 'ORGANISATION_UNIT'
    | 'REFERENCE'
    | 'AGE'
    | 'URL'
    | 'FILE_RESOURCE'
    | 'IMAGE'
    | 'GEOJSON';
