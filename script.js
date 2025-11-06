// Interacción simple: alerta al comprar
document.querySelectorAll('.btn.small').forEach(b=>b.addEventListener('click',e=>{
e.preventDefault();
alert('Producto añadido al carrito. ¡Gracias por tu compra!');
}));