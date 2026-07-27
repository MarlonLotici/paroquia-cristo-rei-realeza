import type { Schema, Struct } from '@strapi/strapi';

export interface HistoriaPilar extends Struct.ComponentSchema {
  collectionName: 'components_historia_pilares';
  info: {
    description: 'Um dos pilares de atua\u00E7\u00E3o da par\u00F3quia (ex.: Ora\u00E7\u00E3o, Catequese, A\u00E7\u00E3o Pastoral)';
    displayName: 'Pilar';
  };
  attributes: {
    icone: Schema.Attribute.Enumeration<['oracao', 'catequese', 'social']> &
      Schema.Attribute.DefaultTo<'oracao'>;
    texto: Schema.Attribute.Text & Schema.Attribute.Required;
    titulo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'historia.pilar': HistoriaPilar;
    }
  }
}
