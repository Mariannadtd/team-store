import './product-card.css';
import { createButton } from '../UI/button/button.js';
import type { Product } from '../../types/product.js';
import { createElement } from '../../utils/create-element.js';

export function createProductCard(
  product: Product,
  onAddToCart?: (product: Product) => void,
): HTMLElement {
  const card = createElement('div', 'product-card');

  const imgContainer = createElement('div', 'img-container');
  const img = document.createElement('img');
  img.src = product.image;
  img.alt = `${product.brand} ${product.model}`;
  imgContainer.append(img);

  const title = createElement('h3', '', product.title);
  const description = createElement('p', '', product.description);
  const producInfoText = createElement('p', 'infospec-heading', 'Info:');
  const productInfo = createElement('ul');
  const brandModel = createElement('li', '', `${product.brand} ${product.model}`);
  const price = createElement('li', '', 'Price: ');
  const priceAmount = createElement('span', 'price', `$${product.price.toFixed(2)}`);
  price.append(priceAmount);

  productInfo.append(producInfoText, brandModel, price);

  const producSpecText = createElement('p', 'infospec-heading', 'specs:');
  const productSpecs = document.createElement('ul');
  const simCards = createElement('li', '', `SIM Cards: ${product.specs.simCards}`);
  const bluetooth = createElement('li', '', `Bluetooth: ${product.specs.bluetooth ? 'Yes' : 'No'}`);
  const camera = createElement('li', '', `Camera: ${product.specs.camera}`);

  productSpecs.append(producSpecText, simCards, bluetooth, camera);

  const productFullSummary = createElement('div', 'infospec-summary');
  productFullSummary.append(productInfo, productSpecs);

  const addToCartButton = createButton({
    text: 'Add to cart',
    disabled: product.stock === 0,
    className: 'add-to-cart-button',
    onClick: () => onAddToCart?.(product),
  });

  const fullTextContent = createElement('div', 'full-text');
  fullTextContent.append(title, description, productFullSummary);

  card.append(imgContainer, fullTextContent, addToCartButton);

  return card;
}
