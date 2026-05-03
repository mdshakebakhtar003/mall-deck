const fs = require("fs");
const path = require("path");

const unsplashImages = [
  "https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
];
const unsplashArrStr = JSON.stringify(unsplashImages);

const dir = path.join(__dirname, "src", "components");
const files = fs.readdirSync(dir).filter(f => f.endsWith("Screen.js"));

files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), "utf8");
  
  if (content.includes("unsplashImages[index % unsplashImages.length]")) {
      return; // Already processed
  }

  // Add the array if not present
  if (!content.includes("const unsplashImages =")) {
      content = content.replace("export default function", `const unsplashImages = ${unsplashArrStr};\n\nexport default function`);
  }
  
  // Find the exact string to replace
  const searchStr = `className={styles.page}\r
              ref={(el) => (pageRefs.current[index] = el)}\r
            >`;
  
  const searchStr2 = `className={styles.page}\n              ref={(el) => (pageRefs.current[index] = el)}\n            >`;

  const replacement = `className={styles.page}
              ref={(el) => (pageRefs.current[index] = el)}
              style={{ 
                backgroundImage: item.bgImage ? \`url(\${item.bgImage})\` : \`url(\${unsplashImages[index % unsplashImages.length]})\`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
            >
              {/* Dark Overlay so text is readable */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)', zIndex: -1 }} />`;

  if (content.includes(searchStr)) {
      content = content.replace(searchStr, replacement);
  } else if (content.includes(searchStr2)) {
      content = content.replace(searchStr2, replacement);
  } else {
      // Try regex if literal fails
      content = content.replace(
          /className=\{styles\.page\}[\s\S]*?ref=\{\(el\) => \(pageRefs\.current\[index\] = el\)\}[\s\S]*?>/,
          replacement
      );
  }

  fs.writeFileSync(path.join(dir, file), content);
});
console.log("Updated all screens!");
