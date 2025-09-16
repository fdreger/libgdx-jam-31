package io.github.gdx31.gwt;

import com.badlogic.gdx.ApplicationListener;
import com.badlogic.gdx.backends.gwt.GwtApplication;
import com.badlogic.gdx.backends.gwt.GwtApplicationConfiguration;
import io.github.gdx31.CoreLauncher;

/** Launches the GWT application. */
public class GwtLauncher extends GwtApplication {
        @Override
        public GwtApplicationConfiguration getConfig () {
            GwtApplicationConfiguration cfg = new GwtApplicationConfiguration(640, 480);
            cfg.padVertical = 0;
            cfg.padHorizontal = 0;
            return cfg;
        }

        @Override
        public ApplicationListener createApplicationListener () {
            return new CoreLauncher();
        }
}
