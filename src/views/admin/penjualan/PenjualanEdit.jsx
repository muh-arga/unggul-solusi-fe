import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, ButtonGroup, Flex, VStack } from '@chakra-ui/react';
import { getPelanggan } from 'api/pelangganService';
import { getBarang } from 'api/barangSerice';
import { getPenjualanDetail, updatePenjualan } from 'api/penjualanService';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';
import ChakraAlert from 'components/alert/ChakraAlert';
import SelectField from 'components/fields/SelectField';

const PenjualanEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    id_nota: '',
    tanggal: '',
    kode_pelanggan: '',
  });
  const [barang, setBarang] = useState([{ kode_barang: '', qty: 1 }]);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, status: '', message: '' });
  const [pelangganList, setPelangganList] = useState([]);
  const [barangList, setBarangList] = useState([]);

  useEffect(() => {
    getPelanggan().then((res) => {
      const { data } = res.data;
      setPelangganList(data);
    });

    getBarang().then((res) => {
      const { data } = res.data;
      setBarangList(data);
    });

    getPenjualanDetail(id).then((res) => {
      const { id_nota, tgl, kode_pelanggan, item_penjualan: barangData } = res.data.data;

      setForm({
        id_nota,
        tanggal: tgl,
        kode_pelanggan,
      });

      const barangFormatted = barangData.map((b) => ({
        kode_barang: b.kode_barang,
        qty: b.qty,
      }));
      setBarang(barangFormatted);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBarangChange = (index, field, value) => {
    const updated = [...barang];
    updated[index][field] = value;
    setBarang(updated);
  };

  const addBarangField = () => {
    setBarang([...barang, { kode_barang: '', qty: 1 }]);
  };

  const removeBarangField = (index) => {
    const updated = [...barang];
    updated.splice(index, 1);
    setBarang(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErrors({});
      const response = await updatePenjualan(id, {
        ...form,
        barang,
      });
      const { status, message } = response.data;

      if (status) {
        setAlert({
          show: true,
          status: 'success',
          message: `${message}`,
        });
        navigate('/admin/penjualan');
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
        setAlert({
          show: true,
          status: 'error',
          message: error.response.data.message,
        });
      } else {
        setAlert({
          show: true,
          status: 'error',
          message: 'Terjadi kesalahan saat mengupdate data.',
        });
      }
    }
  };

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <VStack spacing={4} align="stretch" p={0}>
        {alert.show && (
          <ChakraAlert status={alert.status} message={alert.message} />
        )}
        <Card w="100%">
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="ID Nota"
              value={form.id_nota}
              placeholder="NOTA_1"
              error={errors.id_nota}
              readOnly
            />

            <InputField
              label="Tanggal"
              name="tanggal"
              type="date"
              value={form.tanggal}
              onChange={handleChange}
              error={errors.tanggal}
            />

            <SelectField
              label="Pelanggan"
              name="kode_pelanggan"
              value={form.kode_pelanggan}
              onChange={handleChange}
              placeholder="Pilih Pelanggan"
              options={pelangganList.map((val) => ({
                value: val.id_pelanggan,
                label: val.nama,
              }))}
              error={errors.kode_pelanggan}
            />

            <Box mt={4}>
              {barang.map((item, index) => (
                <Flex key={index} gap={4} align="end">
                  <Box flex="2">
                    <SelectField
                      label={index === 0 ? 'Barang' : ''}
                      name={`kode_barang_${index}`}
                      value={item.kode_barang}
                      onChange={(e) =>
                        handleBarangChange(index, 'kode_barang', e.target.value)
                      }
                      placeholder="Pilih Barang"
                      options={barangList.map((b) => ({
                        value: b.kode,
                        label: `${b.nama} (${b.kode}) - Rp ${Number(b.harga).toLocaleString('id-ID')}`,
                      }))}
                      error={errors[`barang.${index}.kode_barang`]}
                    />
                  </Box>

                  <Box flex="1">
                    <InputField
                      label={index === 0 ? 'Qty' : ''}
                      name={`qty_${index}`}
                      type="number"
                      value={item.qty}
                      onChange={(e) =>
                        handleBarangChange(index, 'qty', e.target.value)
                      }
                      error={errors[`barang.${index}.qty`]}
                    />
                  </Box>

                  {barang.length > 1 && (
                    <Box>
                      <Flex direction="column" mb={'30px'}>
                        <Button
                          colorScheme="red"
                          onClick={() => removeBarangField(index)}
                          mt={index === 0 ? '24px' : '0'}
                        >
                          Hapus
                        </Button>
                      </Flex>
                    </Box>
                  )}
                </Flex>
              ))}

              <Button
                mt={2}
                onClick={addBarangField}
                colorScheme="blue"
                variant="outline"
              >
                Tambah Barang
              </Button>
            </Box>

            <Box mt={4}>
              <ButtonGroup>
                <Button colorScheme="brand" type="submit">
                  Simpan Perubahan
                </Button>

                <Button
                  colorScheme="orange"
                  type="button"
                  onClick={() => navigate('/admin/penjualan')}
                >
                  Kembali
                </Button>
              </ButtonGroup>
            </Box>
          </form>
        </Card>
      </VStack>
    </Box>
  );
};

export default PenjualanEdit;
