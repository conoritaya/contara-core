# Theme Check Notes

## About Shopify Theme Check

Theme Check is Shopify's official linter and static analysis tool for Liquid templates. It helps developers follow Shopify themes & Liquid best practices by analyzing Liquid & JSON files in themes.

## Configuration Issue Resolution

The initial error `Cannot find module 'Shopify/better-for-liquid'` was caused by references to custom plugins in the `.theme-check.yml` file that aren't available in the current environment. We resolved this by:

1. Removing the `require` section from the `.theme-check.yml` file
2. Keeping only the standard configuration settings

This allows Theme Check to run with its default built-in rules without requiring external plugins.

## The `better-for-liquid` Plugin

The `Shopify/better-for-liquid` was a check in earlier versions of Theme Check that enforced better practices for Liquid for-loops. This check has been absorbed into Shopify's modern Theme Check tools.

### What it checked for:

The check was designed to identify inefficient Liquid for-loop patterns and suggest better alternatives. For example:

#### Less efficient:
```liquid
{% for product in collection.products %}
  {% if product.available %}
    <!-- Do something with available products -->
  {% endif %}
{% endfor %}
```

#### More efficient:
```liquid
{% assign available_products = collection.products | where: 'available', true %}
{% for product in available_products %}
  <!-- Do something with available products -->
{% endfor %}
```

By filtering the collection first, we avoid unnecessary iterations in the loop.

## Priority Issues to Fix in the Theme

Based on the Theme Check results, here are the key issues that should be addressed:

### 1. Missing Assets

Several referenced assets don't exist:
- `assets/critical.css`
- `assets/main.css`
- `assets/core.js`
- `assets/product.js`
- `assets/collection.js`
- `assets/analytics.js`

You need to either create these files or update the references in `layout/theme.liquid`.

### 2. Missing Translation Keys

The `featured-product.liquid` section uses several translation keys that don't exist in `locales/en.default.json`, such as:
- `products.product.options`
- `products.product.quantity`
- `products.product.add_to_cart`

Add these keys to your locale file to fix these errors.

### 3. Deprecated Filters

Many instances of deprecated filter `img_url` should be updated to `image_url`, for example:
```liquid
<!-- Change this: -->
{{ image | img_url: '360x' }}

<!-- To this: -->
{{ image | image_url: width: 360 }}
```

### 4. Settings Schema Issues

The theme settings schema has some validation issues that need to be fixed:
- Empty `theme_documentation_url`
- Empty `theme_support_url`
- Empty `theme_support_email`

## Current Status

The original Theme Check repository has been absorbed by and moved to [Shopify/theme-tools](https://github.com/Shopify/theme-tools). This means that some older checks might not be directly available in their original form.

For modern theme development, it's recommended to:

1. Use the latest version of Shopify CLI (`shopify theme check`) for linting
2. Follow the default recommendations in the `.theme-check.yml` configuration
3. Address the warnings and errors reported by Theme Check

## Common Better Practices for Liquid For Loops

Even without the specific plugin, you should follow these practices in your Liquid code:

1. **Filter Collections Before Loops**: Use filters like `where` and `where_exp` to filter collections before iteration.

2. **Use Liquid's Built-in Filters**: Leverage Liquid's built-in filters like `sort`, `uniq`, `compact`, etc.

3. **Paginate Large Collections**: Use pagination for large collections.
   ```liquid
   {% paginate collection.products by 24 %}
     {% for product in collection.products %}
       <!-- Product markup -->
     {% endfor %}
     {{ paginate | default_pagination }}
   {% endpaginate %}
   ```

4. **Avoid Nested Loops When Possible**: Nested loops can lead to performance issues.

5. **Use `{% liquid %}` Tag for Multiple Operations**: Group multiple Liquid operations to reduce the number of Liquid tags.
   ```liquid
   {% liquid
     assign filtered_products = collection.products | where: 'available', true
     assign sorted_products = filtered_products | sort: 'price'
     assign total_products = sorted_products.size
   %}
   ```

6. **Cache Expensive Operations**: Use the `{% capture %}` tag to cache the results of expensive operations.

By following these practices, you can ensure better performance in your Liquid templates even without the specific Theme Check plugin. 