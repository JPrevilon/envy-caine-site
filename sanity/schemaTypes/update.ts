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
  fields?: SchemaField[];
  of?: { type: string }[];
};

type DocumentSchema = {
  name: string;
  title: string;
  type: 'document';
  fields: SchemaField[];
};

const updateSchema: DocumentSchema = {
  name: 'update',
  title: 'Update',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', validation: (Rule) => Rule.required() },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['Music', 'Videos', 'Finesstional', 'Shows', 'Press'] },
      validation: (Rule) => Rule.required()
    },
    { name: 'date', title: 'Date', type: 'date', validation: (Rule) => Rule.required() },
    { name: 'excerpt', title: 'Excerpt', type: 'text', validation: (Rule) => Rule.required() },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] },
    { name: 'image', title: 'Image', type: 'image' },
    { name: 'featured', title: 'Featured', type: 'boolean' }
  ]
};

export default updateSchema;
