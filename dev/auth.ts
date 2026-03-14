import type { Access, Translation, AttributeValue, Sharing } from './shared.js';
import type { OrganisationUnit } from './ou.js';
import type { CategoryOptionGroupSet, Category } from './category.js';

export type AuthConfig = string[] | string | null;

export interface User {
	id: string;
	email?: string;
	name?: string;
	displayName?: string;
	username?: string;
	roles?: string[];
	metadata?: Record<string, any>;
}

export type UserInfo = {
	lastLogin?: Date;
	education?: string;
	jobTitle?: string;
	lastUpdated?: Date;
	password?: string;
	twitter?: string;
	translations?: Translation[]; // Assuming `Translation` is a complex type that maps to an object.
	employer?: string;
	uid?: string;
    id?: string;
    uuid?: string;
	href?: string; // URL
	dataViewOrganisationUnits?: OrganisationUnit[];
	settings?: UserSetting; // COMPLEX
	lastUpdatedBy?: UserInfo; // REFERENCE
	whatsApp?: string; // TEXT
	invitation?: boolean; 
	created?: Date;
	attributeValues?: AttributeValue[]; // Assuming 'AttributeValue' is a complex type
	sharing?: Sharing; // Assuming 'Sharing' is a complex type
	selfRegistered?: boolean;
	groups?: UserGroup[];
	userRoles?: UserRole[]; // Assuming 'UserRole' is a reference type
	firstName?: string;
	phoneNumber?: string;
	nationality?: string;
	name?: string;
	favorite?: boolean;
	birthday?: Date;
	favorites?: string[];
	access?: Access; // Assuming Access is defined elsewhere
	code?: string;
	gender?: string;
	openId?: string;
	displayName?: string;
	externalAuth?: boolean;
	cogsDimensionConstraints?: CategoryOptionGroupSet[]; // Assuming complex reference objects
	accountExpiry?: Date;
	catDimensionConstraints?: Category[];
	teiSearchOrganisationUnits?: OrganisationUnit[]; // array of OrganisationUnit objects
	twoFactorEnabled?: boolean;
	skype?: string;
	surname?: string;
	ldapId?: string; // unique
	disabled?: boolean;
	organisationUnits?: OrganisationUnit[];
	facebookMessenger: string;
	email?: string;
	introduction?: string; // TEXT -> string
	passwordLastUpdated?: Date; // DATE -> Date
	languages?: string; // TEXT -> string
	welcomeMessage?: string;
	userCredentials?: UserCredentialsDto;
	telegram?: string;
	avatar?: FileResource;
	dataViewMaxOrganisationUnitLevel?: number;
	lastCheckedInterpretations?: Date;
	createdBy?: UserInfo;
	interests?: string;
	user?: UserInfo;
	username?: string;
/*
	permissions?: string[];
	uiLocale: string,
	isSuperuser: boolean,
	token?: string;
	*/
};

export interface UserCredentialsDto {
	uid?: string;
	id?: string;
	uuid?: string;
	username?: string;
	externalAuth?: boolean;
	openId?: string;
	ldapId?: string;
	password?: string;
	twoFA?: boolean;
	passwordLastUpdated?: Date;
	cogsDimensionConstraints?: CategoryOptionGroupSet[];
	catDimensionConstraints?: Category[];
	previousPasswords?: string[];
	lastLogin?: Date;
	restoreToken?: string;
	idToken?: string;
	restoreExpiry?: Date;
	selfRegistered?: boolean;
	invitation?: boolean;
	disabled?: boolean;
	accountExpiry?: Date;
	access?: Access;
	sharing?: Sharing;
	userRoles?: UserRole[];
}

export interface UserRole extends BaseEntity {
	name?: string;               // TEXT
	authorities?: string[];
	favorites?: string[];
	access?: Access;
	code?: string;
	displayName?: string;
	attributeValues?: AttributeValue[]; // Replace `object` with the actual interface for AttributeValue if available
	description?: string;
	restrictions?: string[];
	sharing?: Sharing;
	translations?: Translation[];
	href?: string;               // URL
	favorite?: boolean;          // BOOLEAN
	user?: User;
}

export interface UserGroup extends BaseEntity {
	favorites?: string[];
	access?: Access; // COMPLEX object
	code?: string;
	displayName?: string;
	managedByGroups?: UserGroup[];
	attributeValues?: AttributeValue[];
	sharing?: Sharing; // COMPLEX type
	members?: User[]; // REFERENCE COLLECTION, array of objects
	managedGroups?: UserGroup[]; // REFERENCE COLLECTION, array of objects
	translations?: Translation[];
	name?: string; // TEXT
	href?: string; // URL
	favorite?: boolean; // BOOLEAN
	user?: User;
  [x: string]: JSONValue;
}

export interface Authority {
    type: string;
    authorities: string[];
}

export interface UserSetting {
	user: UserInfo;
	name: string;
	value: any;
  /*
	hasValue(): boolean;
	getName(): string;
	setName(name: string): void;
	getUser(): UserInfo;
	setUser(user: UserInfo): void;
	getValue(): any;
	setValue(value: any): void;
    */
}

export interface UserAccess {
	access: Access;
	uid: string | null;
	displayName: string | null;
	user: UserInfo | null;
}

export interface UserGroupAccess {
	access: Access;
	uid: string | null;
	displayName: string | null;
	userGroup: UserGroup | null;
}

/**
 * Security Context Types
 */
export type NodeSecurityLevelTaxonomy = 'public' | 'internal' | 'confidential' | 'restricted';

export interface SecurityContext {
  readonly tenantId?: string;
  readonly userId?: string;
  readonly sessionId?: string;
  readonly encrypted?: boolean;
  readonly algorithm?: string;
  readonly userRoles?: Array<UserRole['name']>;
  readonly userGroups?: Array<UserGroup['name']>;
  readonly permissions?: string[];
  readonly level?: NodeSecurityLevelTaxonomy;
  readonly ipAddress?: string;
  readonly userAgent?: string;
  readonly origin?: string;
  readonly auditLevel?: 'none' | 'basic' | 'detailed' | 'complete';
}