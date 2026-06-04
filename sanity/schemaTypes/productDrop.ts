type ValidationRule = {
  required: () => ValidationRule;
};

type SchemaField = {
  name: string;
  title: string;
  type: string;
  validation?: (Rule: ValidationRule) => ValidationRule;
  options?: {
    list: string[];
  };
};

type DocumentSchema = {
  name: string;
  title: string;
  type: 'document';
  fields: SchemaField[];
};

const productDropSchema: DocumentSchema = {
  name: 'productDrop',
  title: 'Product Drop',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'status', title: 'Status', type: 'string', options: { list: ['Coming Soon', 'Available', 'Sold Out'] } },
    { name: 'price', title: 'Price', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'image', title: 'Image', type: 'image' },
    { name: 'checkoutUrl', title: 'Checkout URL', type: 'url' }
  ]
};

export default productDropSchema;
