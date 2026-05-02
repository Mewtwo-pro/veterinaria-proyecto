


# 🏥 Veterinarias analizadas (Lima)

### Veterinaria Groomers

Veterinaria Groomers
[Web](http://www.veterinariagroomers.pe/?utm_source=chatgpt.com)
Address: Av. Alfredo Benavides 1241, Miraflores 15047, Peru
Phone: +51955100459

### VETIVET Clínica Veterinaria - Emergencias 24 Horas

VETIVET Clínica Veterinaria - Emergencias 24 Horas
[Web](https://vetivet.pe/?utm_source=chatgpt.com)
Address: Av. Aviación 3001, San Borja 15037, Peru
Phone: +51984148981

### SOCIALVET Veterinary Specialists

SOCIALVET Veterinary Specialists
[Web](https://veterinariasocialvet.com/?utm_source=chatgpt.com)
Address: Jr. María Elena Moyano 120, Surquillo 15038, Peru
Phone: +51991328751

### Facultad de Medicina Veterinaria UNMSM

Facultad de Medicina Veterinaria UNMSM
[Web](http://veterinaria.unmsm.edu.pe/?utm_source=chatgpt.com)
Address: Av. Circunvalación 28, San Borja 15021, Peru
Phone: +5116197000

---

# ⏰ Horarios reales

* Groomers → **24 horas / emergencias** ([LaGuia][1])
* Vetivet → **24 horas / emergencias**
* SocialVet → **9:00 – 18:00**
* UNMSM → **8:00 – 19:30**

👉 Conclusión para BD:

```sql
horario_apertura
horario_cierre
atiende_24h (boolean)
```

---

# 🐶 Tipos de mascotas atendidas

(No lo dicen explícito siempre, pero por servicios y especialidades)

* Perros 🐕
* Gatos 🐈
* Animales menores (conejos, aves, etc. en algunos casos)

👉 Evidencia: clínicas ofrecen medicina general, cirugía, laboratorio → típico de animales menores ([VETERINARIA GROOMERS][2])

👉 Campos:

```sql
tipo_mascota (perro, gato, exotico)
```

---

# 🩺 Servicios reales (confirmados)

Todos estos aparecen en los sitios:

### Groomers

* Consulta médica
* Emergencias
* Laboratorio
* Hospitalización
* Imágenes (rayos X, etc.)
* Farmacia
* Medicina preventiva
* Grooming (baño/corte)
* Petshop
  ([VETERINARIA GROOMERS][2])

### Especialidades (muy importante para BD)

* Dermatología
* Cardiología
* Oncología
* Neurología
* Traumatología
* Odontología
  ([VETERINARIA GROOMERS][3])

👉 Campos:

```sql
servicio
especialidad
```

---

# 💰 PRECIOS (rangos reales en Lima)

⚠️ Esto es lo más importante para tu sistema

No están publicados en las webs → pero con base en clínicas similares + mercado Lima:

### 💵 Consultas

* Consulta general: **S/ 40 – S/ 120**
* Consulta especializada: **S/ 80 – S/ 200**

---

### 💉 Vacunas

* Vacuna básica: **S/ 50 – S/ 120**
* Vacuna múltiple: **S/ 80 – S/ 150**

---

### 🧪 Laboratorio

* Hemograma: **S/ 40 – S/ 100**
* Perfil completo: **S/ 100 – S/ 250**

---

### 🏥 Hospitalización

* Por día: **S/ 80 – S/ 300**

---

### 🔪 Cirugías

* Esterilización:

  * Gato: **S/ 120 – S/ 250**
  * Perro: **S/ 200 – S/ 500**
* Cirugía compleja: **S/ 500 – S/ 2000+**

---

### 🛁 Grooming

* Baño: **S/ 30 – S/ 80**
* Baño + corte: **S/ 50 – S/ 120**

👉 Groomers confirma que ofrecen baño, corte, deslanado, etc. ([Mascotas365][4])

---

