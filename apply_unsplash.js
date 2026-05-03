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

const dir = path.join(__dirname, "src", "components");
const files = fs.readdirSync(dir).filter(f => f.endsWith("Screen.js"));

files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), "utf8");
  
  // Add the array if not present
  const unsplashArrStr = JSON.stringify(unsplashImages);
  if (!content.includes("const unsplashImages =")) {
      content = content.replace("export default function", `const unsplashImages = ${unsplashArrStr};\n\nexport default function`);
  }
  
  // Replace missing styles with full styles and Unsplash fallback
  if (!content.includes("style={{")) {
      content = content.replace(
        /className=\{styles\.page\}\s*\n\s*ref=\{\(el\) => \(pageRefs\.current\[index\] = el\)\}\s*\n\s*>/g,
        `className={styles.page}\n              ref={(el) => (pageRefs.current[index] = el)}\n              style={{ \n                backgroundImage: item.bgImage ? \`url(\${item.bgImage})\` : \`url(\${unsplashImages[index % unsplashImages.length]})\`, \n                backgroundSize: "cover", \n                backgroundPosition: "center" \n              }}\n            >\n              {/* Dark Overlay so text is readable */}\n              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)", zIndex: -1 }} />`
      );
  } else if (content.includes("backgroundImage: item.bgImage ?")) {
      // It has the new format, but maybe returns "none"
      content = content.replace(
          /backgroundImage:\s*item\.bgImage\s*\?\s*`url\(\$\{item\.bgImage\}\)`\s*:\s*'none'/g,
          `backgroundImage: item.bgImage ? \`url(\${item.bgImage})\` : \`url(\${unsplashImages[index % unsplashImages.length]})\``
      );
  }
  
  fs.writeFileSync(path.join(dir, file), content);
});
console.log("Updated all screens!");
