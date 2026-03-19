import zipfile
import os

files_to_zip = [
    'index.html',
    'register.html',
    'style.css',
    'script.js',
    'register.js'
]

output_filename = 'red_club_register_website.zip'

def create_zip(output_path, files):
    with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for file in files:
            if os.path.exists(file):
                zipf.write(file)
                print(f"Added: {file}")
            else:
                print(f"Warning: {file} not found!")

if __name__ == "__main__":
    create_zip(output_filename, files_to_zip)
    print(f"\nSuccessfully created {output_filename}")
