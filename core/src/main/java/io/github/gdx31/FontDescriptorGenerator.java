import java.io.FileWriter;
import java.io.IOException;

public class FontDescriptorGenerator {
    public static void main(String[] args) {
        try (FileWriter writer = new FileWriter("font.fnt")) {
            // Header
            writer.write("info face=\"District\" size=8 bold=0 italic=0 charset=\"\" unicode=1 stretchH=100 smooth=0 aa=1 padding=0,0,0,0 spacing=1,1\n");
            writer.write("common lineHeight=8 base=8 scaleW=256 scaleH=240 pages=1 packed=0\n");
            writer.write("page id=0 file=\"District.png\"\n");
            writer.write("chars count=95\n");

            // Generate characters from ASCII 32 (space) to 126 (~)
            for (int i = 32; i <= 126; i++) {
                int x = (i % 32) * 8;
                int y = ((i - 32) / 32) * 8 + 216;  // Start at y=216
                writer.write(String.format("char id=%d   x=%d     y=%d    width=8     height=8     xoffset=0     yoffset=0     xadvance=8     page=0  chnl=15\n",
                    i, x, y));
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
