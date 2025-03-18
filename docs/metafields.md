# Contara Core Metafield Definitions

This document outlines the metafields used in the Contara Core theme and how to set them up in your Shopify Admin.

## Setting Up Metafields

To add these metafields to your store:

1. Go to **Settings** > **Custom data** in your Shopify Admin
2. Select the resource (e.g., Product, Collection)
3. Click **Add definition**
4. Configure the metafield as specified below

## Product Metafields

### Specifications

- **Resource**: Product
- **Namespace and key**: `custom.specifications`
- **Name**: Specifications
- **Description**: Detailed product specifications
- **Type**: Rich text
- **Validations**: None

### Features List

- **Resource**: Product
- **Namespace and key**: `custom.features`
- **Name**: Features
- **Description**: List of product features
- **Type**: List of single line text
- **Validations**: None

### Material

- **Resource**: Product
- **Namespace and key**: `custom.material`
- **Name**: Material
- **Description**: Primary material of the product
- **Type**: Single line text
- **Validations**: None

### Material Info

- **Resource**: Product
- **Namespace and key**: `custom.material_info`
- **Name**: Material Information
- **Description**: Reference to a page with more info about the material
- **Type**: Page reference
- **Validations**: None

### Shipping Info

- **Resource**: Product
- **Namespace and key**: `custom.shipping_info`
- **Name**: Shipping Information
- **Description**: Special shipping details for this product
- **Type**: Rich text
- **Validations**: None

## Collection Metafields

### Featured Text

- **Resource**: Collection
- **Namespace and key**: `custom.featured_text`
- **Name**: Featured Text
- **Description**: Highlighted text shown on collection page
- **Type**: Single line text
- **Validations**: None

### Seasonal Banner

- **Resource**: Collection
- **Namespace and key**: `custom.seasonal_banner`
- **Name**: Seasonal Banner
- **Description**: Promotional banner for seasonal collections
- **Type**: Single line text
- **Validations**: None

### Background Video

- **Resource**: Collection
- **Namespace and key**: `custom.background_video`
- **Name**: Background Video
- **Description**: URL to a video to use as collection background
- **Type**: URL
- **Validations**: None

## Adding Metafields via API

You can also add these metafield definitions programmatically using the Shopify Admin API:

```graphql
mutation {
  metafieldDefinitionCreate(
    definition: {
      name: "Specifications"
      namespace: "custom"
      key: "specifications"
      description: "Detailed product specifications"
      ownerType: PRODUCT
      type: {
        name: "rich_text"
      }
    }
  ) {
    metafieldDefinition {
      id
    }
    userErrors {
      field
      message
    }
  }
}
```

## Using Metafields in Theme Code

The Contara Core theme is already set up to use these metafields in the following locations:

- Product page: Displays specifications, features, material, and shipping info
- Collection pages: Shows featured text, seasonal banner, and optionally a video background

## Setting Values in Bulk

For bulk updates to metafield values, consider using a CSV import via the Shopify Admin or the Shopify CLI's `bulkimport` command. 