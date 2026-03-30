import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { EMPTY_FILTERS } from "../entities/vehicle/model/constants";
import { vehicles as seedVehicles } from "../entities/vehicle/model/mock-data";
import { buildVehicleHash, getInitialRoute } from "../entities/vehicle/lib/routing";
import { compareDocumentValues, compareValues, createVehicleFromDraft, reorderItems } from "../entities/vehicle/lib/helpers";
import { THEME_STORAGE_KEY } from "../shared/config/storage";
import { Sidebar } from "../widgets/sidebar/ui/sidebar";
import { Topbar } from "../widgets/topbar/ui/topbar";
import { FleetPage } from "../pages/fleet/ui/fleet-page";
import { VehicleDetailPage } from "../pages/vehicle/ui/vehicle-detail-page";
import {
  AccountModal,
  ConfirmModal,
  DocumentPreviewModal,
  DocumentSortModal,
  FiltersModal,
  GalleryPreviewModal,
  GalleryUploadModal,
  SortModal,
  VehicleFormModal,
} from "../features/fleet-management/ui/modals";

function App() {
  const defaultVehicleId = seedVehicles[0]?.id ?? null;
  const initialRoute = typeof window !== "undefined"
    ? getInitialRoute(defaultVehicleId)
    : { view: "fleet", vehicleId: defaultVehicleId, tab: "overview" };

  const [vehicles, setVehicles] = useState(seedVehicles);
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [selectedVehicleId, setSelectedVehicleId] = useState(initialRoute.vehicleId);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem(THEME_STORAGE_KEY) ?? "dark";
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortConfig, setSortConfig] = useState({ field: "number", direction: "asc" });
  const [documentSortConfig, setDocumentSortConfig] = useState({ field: "expiresAt", direction: "asc" });
  const [modal, setModal] = useState(null);
  const [selectedGalleryIds, setSelectedGalleryIds] = useState([]);
  const [draggedGalleryId, setDraggedGalleryId] = useState(null);
  const [toast, setToast] = useState("");

  const deferredSearch = useDeferredValue(searchTerm);

  const visibleVehicles = useMemo(() => {
    const normalizedQuery = deferredSearch.trim().toLowerCase();
    const next = vehicles
      .filter((vehicle) => {
        const matchesQuery = !normalizedQuery
          || [vehicle.number, vehicle.brand, vehicle.model, vehicle.color]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        const matchesStatus = filters.status === "Усі" || vehicle.status === filters.status;
        const matchesBrand = !filters.brands.length || filters.brands.includes(vehicle.brand);
        const matchesColor = !filters.colors.length || filters.colors.includes(vehicle.color);

        return matchesQuery && matchesStatus && matchesBrand && matchesColor;
      })
      .sort((left, right) => compareValues(left, right, sortConfig.field));

    return sortConfig.direction === "desc" ? next.reverse() : next;
  }, [deferredSearch, filters, sortConfig, vehicles]);

  const selectedVehicle = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedVehicleId) ?? vehicles[0] ?? null,
    [selectedVehicleId, vehicles],
  );

  const detailVehicle = useMemo(() => {
    if (!selectedVehicle) return null;

    const nextDocuments = [...selectedVehicle.documents].sort((left, right) =>
      compareDocumentValues(left, right, documentSortConfig.field),
    );

    if (documentSortConfig.direction === "desc") {
      nextDocuments.reverse();
    }

    return {
      ...selectedVehicle,
      documents: nextDocuments,
    };
  }, [documentSortConfig.direction, documentSortConfig.field, selectedVehicle]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    function handleHashChange() {
      const route = getInitialRoute(vehicles[0]?.id ?? null);
      setActiveView(route.view);
      setSelectedVehicleId(route.vehicleId);
      setActiveTab(route.tab);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [vehicles]);

  useEffect(() => {
    if (!selectedVehicle && vehicles[0]) {
      setSelectedVehicleId(vehicles[0].id);
      setActiveView("fleet");
    }
  }, [selectedVehicle, vehicles]);

  useEffect(() => {
    setSelectedGalleryIds([]);
  }, [selectedVehicleId, activeTab]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function navigateFleet() {
    startTransition(() => {
      setActiveView("fleet");
      window.location.hash = "fleet";
    });
  }

  function navigateVehicle(vehicleId, tab = "overview") {
    startTransition(() => {
      setActiveView("detail");
      setSelectedVehicleId(vehicleId);
      setActiveTab(tab);
      window.location.hash = buildVehicleHash(vehicleId, tab);
    });
  }

  function handleTabChange(tab) {
    if (!selectedVehicle) return;
    setActiveTab(tab);
    window.location.hash = buildVehicleHash(selectedVehicle.id, tab);
  }

  function handleHeaderSort(field) {
    setSortConfig((current) => ({
      field,
      direction: current.field === field && current.direction === "asc" ? "desc" : "asc",
    }));
  }

  function openVehicleForm(vehicle = null) {
    setModal({ type: "vehicle-form", vehicle });
  }

  function saveVehicle(draft) {
    const nextVehicle = createVehicleFromDraft(draft, modal?.vehicle ?? undefined);

    setVehicles((current) => {
      if (modal?.vehicle) {
        return current.map((item) => (item.id === nextVehicle.id ? nextVehicle : item));
      }

      return [nextVehicle, ...current];
    });

    setModal(null);
    setToast(modal?.vehicle ? "Картку транспорту оновлено" : "Новий транспорт додано");

    if (!modal?.vehicle) {
      navigateVehicle(nextVehicle.id);
    }
  }

  function updateGallery(updater) {
    if (!selectedVehicle) return;
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle.id === selectedVehicle.id
          ? { ...vehicle, gallery: updater(vehicle.gallery) }
          : vehicle,
      ),
    );
  }

  const appClassName = `app-shell theme-${theme}`;

  return (
    <div className={appClassName}>
      <Sidebar
        activeView={activeView}
        onNavigateFleet={navigateFleet}
        onGhostClick={(label) => {
          if (label === "Акаунт") {
            setModal({ type: "account" });
            return;
          }

          if (label === "Вихід") {
            setModal({ type: "confirm-logout" });
            return;
          }

          setToast(`Розділ "${label}" поки недоступний у цій версії інтерфейсу.`);
        }}
      />

      <main className="app-main">
        <Topbar
          activeView={activeView}
          selectedVehicle={selectedVehicle}
          theme={theme}
          onBack={navigateFleet}
          onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          onOpenVehicleForm={() => openVehicleForm(activeView === "detail" ? selectedVehicle : null)}
        />

        {activeView === "fleet" ? (
          <FleetPage
            vehicles={visibleVehicles}
            allVehicles={vehicles}
            searchTerm={searchTerm}
            filters={filters}
            sortConfig={sortConfig}
            onSearchChange={(value) => startTransition(() => setSearchTerm(value))}
            onOpenFilters={() => setModal({ type: "filters" })}
            onOpenSort={() => setModal({ type: "sort" })}
            onSort={handleHeaderSort}
            onOpenVehicle={navigateVehicle}
            onOpenVehicleForm={openVehicleForm}
            onResetFilters={() => {
              setFilters(EMPTY_FILTERS);
              setSearchTerm("");
            }}
          />
        ) : null}

        {activeView === "detail" && detailVehicle ? (
          <VehicleDetailPage
            vehicle={detailVehicle}
            activeTab={activeTab}
            selectedGalleryIds={selectedGalleryIds}
            onChangeTab={handleTabChange}
            onPreviewDocument={(document) => setModal({ type: "document-preview", document })}
            onPreviewGallery={(item) => setModal({ type: "gallery-preview", item })}
            onOpenGalleryUpload={() => setModal({ type: "gallery-upload" })}
            onSelectGallery={(id) =>
              setSelectedGalleryIds((current) =>
                current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
              )
            }
            onSelectAllGallery={() => setSelectedGalleryIds(selectedVehicle.gallery.map((item) => item.id))}
            onClearGallerySelection={() => setSelectedGalleryIds([])}
            onDeleteGallerySelection={() => {
              if (!selectedGalleryIds.length) {
                setToast("Спочатку оберіть хоча б одне зображення.");
                return;
              }
              setModal({ type: "confirm-gallery-delete" });
            }}
            onGalleryDragStart={setDraggedGalleryId}
            onGalleryDrop={(targetId) => {
              if (!draggedGalleryId) return;
              updateGallery((gallery) => reorderItems(gallery, draggedGalleryId, targetId));
              setDraggedGalleryId(null);
            }}
            onOpenSort={() => setModal({ type: "document-sort" })}
          />
        ) : null}
      </main>

      {toast ? <div className="toast">{toast}</div> : null}

      {modal?.type === "filters" ? (
        <FiltersModal
          initialFilters={filters}
          onClose={() => setModal(null)}
          onApply={(nextFilters) => {
            setFilters(nextFilters);
            setModal(null);
          }}
        />
      ) : null}

      {modal?.type === "sort" ? (
        <SortModal
          initialSort={sortConfig}
          onClose={() => setModal(null)}
          onApply={(nextSort) => {
            setSortConfig(nextSort);
            setModal(null);
          }}
        />
      ) : null}

      {modal?.type === "document-sort" ? (
        <DocumentSortModal
          initialSort={documentSortConfig}
          onClose={() => setModal(null)}
          onApply={(nextSort) => {
            setDocumentSortConfig(nextSort);
            setModal(null);
          }}
        />
      ) : null}

      {modal?.type === "vehicle-form" ? (
        <VehicleFormModal
          vehicle={modal.vehicle}
          onClose={() => setModal(null)}
          onSubmit={saveVehicle}
        />
      ) : null}

      {modal?.type === "account" ? (
        <AccountModal theme={theme} vehiclesCount={vehicles.length} onClose={() => setModal(null)} />
      ) : null}

      {modal?.type === "document-preview" ? (
        <DocumentPreviewModal document={modal.document} onClose={() => setModal(null)} />
      ) : null}

      {modal?.type === "gallery-preview" ? (
        <GalleryPreviewModal item={modal.item} onClose={() => setModal(null)} />
      ) : null}

      {modal?.type === "gallery-upload" && selectedVehicle ? (
        <GalleryUploadModal
          vehicle={selectedVehicle}
          onClose={() => setModal(null)}
          onSubmit={(item) => {
            updateGallery((gallery) => [...gallery, item]);
            setModal(null);
            setToast("Зображення додано до галереї");
          }}
        />
      ) : null}

      {modal?.type === "confirm-gallery-delete" ? (
        <ConfirmModal
          title="Видалити вибрані зображення?"
          message="Ця дія симулює пакетне видалення елементів галереї."
          confirmLabel="Видалити"
          onClose={() => setModal(null)}
          onConfirm={() => {
            updateGallery((gallery) => gallery.filter((item) => !selectedGalleryIds.includes(item.id)));
            setSelectedGalleryIds([]);
            setModal(null);
            setToast("Вибрані зображення видалено");
          }}
        />
      ) : null}

      {modal?.type === "confirm-logout" ? (
        <ConfirmModal
          title="Завершити сеанс перегляду?"
          message="Ця дія поверне вас до списку транспорту та закриє відкриту картку."
          confirmLabel="Вийти"
          onClose={() => setModal(null)}
          onConfirm={() => {
            setModal(null);
            setActiveTab("overview");
            setSelectedGalleryIds([]);
            navigateFleet();
            setToast("Сеанс перегляду завершено");
          }}
        />
      ) : null}
    </div>
  );
}

export default App;
