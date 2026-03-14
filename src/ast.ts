// @dndhub/ast/src/types/index.ts
import type {
  FieldOperatorTaxonomy, 
  LogicalOperatorTaxonomy, DocumentOperatorTaxonomy, 
  ArithmeticOperatorTaxonomy, BitwiseOperatorTaxonomy, 
  UnaryOperatorTaxonomy, NodeSecurityLevelTaxonomy,
  NidPrefixTaxonomy
} from '@dndhub/taxonomy';

// ✅ new generic ID type
export type NodeId<P extends string = 'nid'> =
  `${P}_${string}` & { readonly __brand: 'NodeId' };

// ✅ keep Nid strict and canonical
export type Nid = `${NidPrefixTaxonomy}_${string}` & { readonly __brand?: 'Nid' };


// AST Mutation types
export interface ASTMutation {
  op: 'add' | 'update' | 'delete' | 'move';
  path: string;
  value?: any;
  oldValue?: any;
}

export interface ASTNode {
  readonly nid: Nid;                    // collision-resistant global identity
  readonly kind: string;                // discriminator
  readonly parent?: Nid;
  readonly children?: readonly Nid[];
  readonly props?: unknown;
  readonly loc?: SourceLocation;
  readonly lastModified?: number;
  readonly lastModifiedBy?: number;
  readonly metadata?: {
    hash?: string;
    tags?: readonly string[];
    createdAt?: number;
    author?: string;
  };
}

export type NodeMetadata = ASTNode['metadata'];
export type FrozenMetadata = Record<string, any>;

export interface SourceLocation {
  readonly start: Position;
  readonly end: Position;
  readonly source?: string;
  readonly file?: string;
}

export interface Position {
  readonly line: number;
  readonly column: number;
  readonly offset?: number;
}

//============== NID Generator ==================
export interface NIDGeneratorOptions {
  machineId?: number;
  epoch?: number;
  sequenceBits?: number;
}

export interface NIDMetadata {
  tenantId?: string;
  userId?: string;
  securityLevel?: NodeSecurityLevelTaxonomy;
  nodeType?: string;
  parentId?: string;
  createdAt?: number;
  tags?: string[];
}

export interface NIDValidationResult {
    valid: boolean;
    errors?: string[];
    warnings?: string[];
    metadata?: NIDMetadata;
}



//============== Primitive Nodes ==================
export interface IdentifierNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'identifier';
  readonly name: string;
  readonly scope?: 'local' | 'global' | 'parameter';
}

export interface LiteralNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'literal';
  readonly value: string | number | boolean | null | RegExp | Date | bigint;
  readonly raw?: string;
  readonly type?: 'string' | 'number' | 'boolean' | 'null' | 'regexp' | 'date' | 'bigint';
}

export interface ArrayNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'array';
  readonly elements: ReadonlyArray<ArrayNode | null>;
  readonly sparse?: boolean;
}

export interface ObjectNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'object';
  readonly properties: readonly Property[];
}

export interface Property {
  readonly key: IdentifierNode | LiteralNode | ComputedKey;
  readonly value: GranularNode;
  readonly computed?: boolean;
  readonly shorthand?: boolean;
  readonly method?: boolean;
}

export interface ComputedKey extends Omit<ASTNode,'kind'> {
  readonly kind: 'identifier';
  readonly node: GranularNode;
}

// Binary Operations (Evolves FieldNode)
export interface BinaryNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'binary';
  readonly operator: BinaryOperator;
  readonly left: GranularNode;
  readonly right: unknown;
  readonly parenthesized?: boolean;
}

export type BinaryOperator = FieldOperatorTaxonomy | ArithmeticOperatorTaxonomy | BitwiseOperatorTaxonomy;

// Logical Operations (Evolves CompoundNode)
export interface LogicalNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'logical';
  readonly operator: LogicalOperatorTaxonomy;
  readonly operands: readonly ASTNode[]; // n-ary for optimization
}

export interface UnaryNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'unary';
  readonly operator: UnaryOperatorTaxonomy;
  readonly argument: GranularNode;
  readonly prefix: boolean;
}

// Document Operations (Evolves DocumentNode)
export interface DocumentNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'document';
  readonly operator: DocumentOperatorTaxonomy;
  readonly documents?: readonly ObjectNode[];
  readonly pipeline?: readonly AggregateNode[];
  readonly options?: ObjectNode;
}

export interface AggregateNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'aggregate';
  readonly stage: string; // $match, $group, etc.
  readonly node: ObjectNode;
}

// Control Flow
export interface ConditionalNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'conditional';
  readonly test: GranularNode;
  readonly consequent: GranularNode;
  readonly alternate: GranularNode;
}

export interface IfStatementNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'ifStatement';
  readonly test: GranularNode;
  readonly consequent: GranularExpression;
  readonly alternate?: GranularExpression;
}

export interface SwitchStatementNode extends Omit<ASTNode,'kind'> {
  readonly kind: 'switchStatement';
  readonly discriminant: GranularNode;
  readonly cases: readonly SwitchCase[];
}

export interface SwitchCase {
  readonly test?: GranularNode; // null for default
  readonly consequent: readonly GranularExpression[];
}

export type GranularNode =
  | IdentifierNode
  | LiteralNode
  | ArrayNode
  | ObjectNode
  | BinaryNode
  | LogicalNode
  | UnaryNode
  | DocumentNode
  | AggregateNode
  | ConditionalNode
  | IfStatementNode
  | SwitchStatementNode
  ;
  
export type GranularExpression =
  | GranularNode
  | IfStatementNode
  | SwitchStatementNode;