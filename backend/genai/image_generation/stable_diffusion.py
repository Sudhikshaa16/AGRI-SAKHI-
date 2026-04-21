from diffusers import StableDiffusionPipeline
import torch
import uuid

pipe = StableDiffusionPipeline.from_pretrained(
    "runwayml/stable-diffusion-v1-5"
)

pipe = pipe.to("cpu")

def generate_image(prompt):

    image = pipe(prompt).images[0]

    filename = f"{uuid.uuid4()}.png"

    path = f"generated_images/{filename}"

    image.save(path)

    return path