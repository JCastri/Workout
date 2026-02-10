from PIL import Image, ImageDraw, ImageFont
import os

def create_gradient(width, height):
    """Crear un gradiente púrpura-azul"""
    img = Image.new('RGB', (width, height))
    draw = ImageDraw.Draw(img)
    
    for y in range(height):
        # Gradiente de azul-púrpura
        r = int(102 + (118 - 102) * (y / height))
        g = int(126 + (75 - 126) * (y / height))
        b = int(234 + (162 - 234) * (y / height))
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    
    return img

def create_icon(size, filename):
    """Crear icono con diseño de pesas"""
    # Crear imagen base con gradiente
    img = create_gradient(size, size)
    draw = ImageDraw.Draw(img)
    
    # Escalar elementos según tamaño
    scale = size / 192
    
    # Dibujar barra de pesas (simplificado)
    center_y = size // 2
    
    # Pesas izquierda
    left_weight_x = int(48 * scale)
    weight_width = int(12 * scale)
    weight_height = int(48 * scale)
    draw.rounded_rectangle(
        [left_weight_x, center_y - weight_height//2, 
         left_weight_x + weight_width, center_y + weight_height//2],
        radius=int(3 * scale),
        fill='white'
    )
    
    # Barra izquierda
    bar_start = left_weight_x + weight_width
    bar_width = int(24 * scale)
    bar_height = int(8 * scale)
    draw.rounded_rectangle(
        [bar_start, center_y - bar_height//2,
         bar_start + bar_width, center_y + bar_height//2],
        radius=int(2 * scale),
        fill='white'
    )
    
    # Centro
    center_start = bar_start + bar_width
    center_width = int(24 * scale)
    center_height = int(16 * scale)
    draw.rounded_rectangle(
        [center_start, center_y - center_height//2,
         center_start + center_width, center_y + center_height//2],
        radius=int(4 * scale),
        fill='white'
    )
    
    # Barra derecha
    bar2_start = center_start + center_width
    draw.rounded_rectangle(
        [bar2_start, center_y - bar_height//2,
         bar2_start + bar_width, center_y + bar_height//2],
        radius=int(2 * scale),
        fill='white'
    )
    
    # Pesas derecha
    right_weight_x = bar2_start + bar_width
    draw.rounded_rectangle(
        [right_weight_x, center_y - weight_height//2,
         right_weight_x + weight_width, center_y + weight_height//2],
        radius=int(3 * scale),
        fill='white'
    )
    
    # Círculo de tiempo
    timer_y = int(140 * scale)
    timer_radius = int(20 * scale)
    draw.ellipse(
        [size//2 - timer_radius, timer_y - timer_radius,
         size//2 + timer_radius, timer_y + timer_radius],
        fill=(255, 255, 255, 76)  # Blanco semi-transparente
    )
    
    # Texto "45"
    try:
        font_size = int(18 * scale)
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        font = ImageFont.load_default()
    
    text = "45"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    text_x = size//2 - text_width//2
    text_y = timer_y - text_height//2
    
    draw.text((text_x, text_y), text, fill='white', font=font)
    
    # Guardar con esquinas redondeadas
    img.save(filename, 'PNG')
    print(f"✓ Creado {filename} ({size}x{size})")

# Crear ambos iconos
os.chdir('/home/claude/workout-timer')
create_icon(192, 'icon-192.png')
create_icon(512, 'icon-512.png')

print("\n¡Iconos creados exitosamente!")
